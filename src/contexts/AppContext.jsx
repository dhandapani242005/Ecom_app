import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_BIKES, DEALER_INFO, MOCK_CUSTOMERS } from '../data/mockData';
import toast from 'react-hot-toast';
import { ref, onValue, set, update } from 'firebase/database';
import { db } from '../firebase/firebase';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [bikes, setBikes] = useState(() => {
    const saved = localStorage.getItem('apex_bikes');
    return saved ? JSON.parse(saved) : MOCK_BIKES;
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('apex_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [comparedBikes, setComparedBikes] = useState(() => {
    const saved = localStorage.getItem('apex_compared');
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = localStorage.getItem('apex_recently_viewed');
    return saved ? JSON.parse(saved) : [];
  });

  const [inquiries, setInquiries] = useState(() => {
    const saved = localStorage.getItem('apex_inquiries');
    if (saved) return JSON.parse(saved);
    // Flatten inquiries from mock customers initially
    const initialInquiries = [];
    MOCK_CUSTOMERS.forEach(cust => {
      cust.inquiries.forEach(inq => {
        initialInquiries.push({
          ...inq,
          customerName: cust.name,
          customerEmail: cust.email,
          customerPhone: cust.phone
        });
      });
    });
    return initialInquiries;
  });

  const [dealerInfo, setDealerInfo] = useState(() => {
    const saved = localStorage.getItem('apex_dealer_info');
    return saved ? JSON.parse(saved) : DEALER_INFO;
  });

  const [currentRole, setCurrentRole] = useState(() => {
    const saved = localStorage.getItem('apex_role');
    return saved ? saved : 'customer'; // 'customer' or 'admin'
  });

  // Local caching side effects
  useEffect(() => {
    localStorage.setItem('apex_bikes', JSON.stringify(bikes));
  }, [bikes]);

  useEffect(() => {
    localStorage.setItem('apex_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('apex_compared', JSON.stringify(comparedBikes));
  }, [comparedBikes]);

  useEffect(() => {
    localStorage.setItem('apex_recently_viewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem('apex_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('apex_dealer_info', JSON.stringify(dealerInfo));
  }, [dealerInfo]);

  useEffect(() => {
    localStorage.setItem('apex_role', currentRole);
  }, [currentRole]);

  // 1. Firebase Database Seeding check on mount
  useEffect(() => {
    const bikesRef = ref(db, 'bikes');
    const unsubscribe = onValue(bikesRef, (snapshot) => {
      unsubscribe();
      const val = snapshot.val() || {};
      const hasMockData = snapshot.exists() && (val['bike-101'] || val['bike-102'] || val['bike-103']);

      if (hasMockData || !snapshot.exists()) {
        console.log("Mock data detected or database empty. Wiping database to start fresh with real data...");
        set(ref(db, 'bikes'), null);
        set(ref(db, 'inquiries'), null);
        set(ref(db, 'dealerInfo'), DEALER_INFO);
        set(ref(db, 'meta/seeded'), true);
      }
    });
  }, []);

  // 2. Realtime listener for Bikes
  useEffect(() => {
    const bikesRef = ref(db, 'bikes');
    const unsubscribe = onValue(bikesRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val();
        setBikes(Object.values(val));
      } else {
        setBikes([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // 3. Realtime listener for Inquiries
  useEffect(() => {
    const inquiriesRef = ref(db, 'inquiries');
    const unsubscribe = onValue(inquiriesRef, (snapshot) => {
      if (snapshot.exists()) {
        const val = snapshot.val();
        setInquiries(Object.values(val));
      } else {
        setInquiries([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // 4. Realtime listener for DealerInfo
  useEffect(() => {
    const dealerInfoRef = ref(db, 'dealerInfo');
    const unsubscribe = onValue(dealerInfoRef, (snapshot) => {
      if (snapshot.exists()) {
        setDealerInfo(snapshot.val());
      }
    });
    return () => unsubscribe();
  }, []);

  // Bike actions
  const addBike = (bike) => {
    set(ref(db, `bikes/${bike.id}`), bike)
      .then(() => {
        toast.success("Bike added successfully to inventory!");
      })
      .catch((err) => {
        toast.error("Failed to add bike: " + err.message);
      });
  };

  const editBike = (id, updatedBike) => {
    update(ref(db, `bikes/${id}`), updatedBike)
      .then(() => {
        toast.success("Bike specifications updated!");
      })
      .catch((err) => {
        toast.error("Failed to update bike: " + err.message);
      });
  };

  const deleteBike = (id) => {
    set(ref(db, `bikes/${id}`), null)
      .then(() => {
        toast.success("Bike deleted from inventory.");
      })
      .catch((err) => {
        toast.error("Failed to delete bike: " + err.message);
      });
    setWishlist(prev => prev.filter(bikeId => bikeId !== id));
    setComparedBikes(prev => prev.filter(b => b.id !== id));
  };

  const duplicateBike = (id) => {
    const bike = bikes.find(b => b.id === id);
    if (bike) {
      const duplicatedId = `bike-${Date.now()}`;
      const duplicated = {
        ...bike,
        id: duplicatedId,
        name: `${bike.name} (Copy)`,
        createdAt: new Date().toISOString()
      };
      set(ref(db, `bikes/${duplicatedId}`), duplicated)
        .then(() => {
          toast.success("Bike listing duplicated!");
        })
        .catch((err) => {
          toast.error("Failed to duplicate bike: " + err.message);
        });
    }
  };

  const archiveBike = (id) => {
    const bike = bikes.find(b => b.id === id);
    if (bike) {
      const newStatus = bike.status === 'Archived' ? 'Available' : 'Archived';
      update(ref(db, `bikes/${id}`), { status: newStatus })
        .then(() => {
          toast.success("Bike status changed.");
        })
        .catch((err) => {
          toast.error("Failed to archive bike: " + err.message);
        });
    }
  };

  const markStatus = (id, status) => {
    update(ref(db, `bikes/${id}`), { status })
      .then(() => {
        toast.success(`Bike marked as ${status}!`);
      })
      .catch((err) => {
        toast.error("Failed to update status: " + err.message);
      });
  };

  const toggleWishlist = (bikeId) => {
    setWishlist(prev => {
      const exists = prev.includes(bikeId);
      if (exists) {
        toast.error("Removed from Wishlist");
        return prev.filter(id => id !== bikeId);
      } else {
        toast.success("Added to Wishlist!");
        return [...prev, bikeId];
      }
    });
  };

  const addToCompare = (bike) => {
    setComparedBikes(prev => {
      const exists = prev.find(b => b.id === bike.id);
      if (exists) {
        toast.error("Already in comparison list.");
        return prev;
      }
      if (prev.length >= 4) {
        toast.error("You can compare up to 4 bikes only.");
        return prev;
      }
      toast.success(`${bike.name} added for comparison.`);
      return [...prev, bike];
    });
  };

  const removeFromCompare = (bikeId) => {
    setComparedBikes(prev => prev.filter(b => b.id !== bikeId));
    toast.success("Removed from comparison.");
  };

  const clearComparison = () => {
    setComparedBikes([]);
    toast.success("Comparison list cleared.");
  };

  const addToRecentlyViewed = (bikeId) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== bikeId);
      return [bikeId, ...filtered].slice(0, 6); // keep last 6
    });
  };

  const submitInquiry = (inquiry) => {
    const inqId = `inq-${Date.now()}`;
    const newInq = {
      id: inqId,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending',
      ...inquiry
    };
    set(ref(db, `inquiries/${inqId}`), newInq)
      .then(() => {
        toast.success("Enquiry submitted successfully! The dealer will contact you soon.");
      })
      .catch((err) => {
        toast.error("Failed to submit enquiry: " + err.message);
      });
  };

  const updateInquiryStatus = (id, status) => {
    update(ref(db, `inquiries/${id}`), { status })
      .then(() => {
        toast.success(`Inquiry marked as ${status}`);
      })
      .catch((err) => {
        toast.error("Failed to update status: " + err.message);
      });
  };

  const updateDealerInfo = (info) => {
    setDealerInfo(info);
    set(ref(db, 'dealerInfo'), info)
      .catch((err) => {
        toast.error("Failed to update dealer settings: " + err.message);
      });
  };

  return (
    <AppContext.Provider value={{
      bikes,
      wishlist,
      comparedBikes,
      recentlyViewed,
      inquiries,
      dealerInfo,
      setDealerInfo: updateDealerInfo,
      currentRole,
      setCurrentRole,
      addBike,
      editBike,
      deleteBike,
      duplicateBike,
      archiveBike,
      markStatus,
      toggleWishlist,
      addToCompare,
      removeFromCompare,
      clearComparison,
      addToRecentlyViewed,
      submitInquiry,
      updateInquiryStatus
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
