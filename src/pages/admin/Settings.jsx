import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Settings as SettingsIcon, Save, Key, User, Globe, Clock, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Settings() {
  const { dealerInfo, setDealerInfo } = useApp();

  const [name, setName] = useState(dealerInfo.name);
  const [slogan, setSlogan] = useState(dealerInfo.slogan);
  const [phone, setPhone] = useState(dealerInfo.phone);
  const [whatsapp, setWhatsapp] = useState(dealerInfo.whatsapp);
  const [email, setEmail] = useState(dealerInfo.email);
  const [address, setAddress] = useState(dealerInfo.address);

  // Social Links
  const [instagram, setInstagram] = useState(dealerInfo.socials.instagram);
  const [facebook, setFacebook] = useState(dealerInfo.socials.facebook);
  const [youtube, setYoutube] = useState(dealerInfo.socials.youtube);

  // Firebase configurations
  const [firebaseApiKey, setFirebaseApiKey] = useState(dealerInfo.firebaseConfig.apiKey);
  const [firebaseProjectId, setFirebaseProjectId] = useState(dealerInfo.firebaseConfig.projectId);
  const [firebaseAuthDomain, setFirebaseAuthDomain] = useState(dealerInfo.firebaseConfig.authDomain);
  const [firebaseStorageBucket, setFirebaseStorageBucket] = useState(dealerInfo.firebaseConfig.storageBucket);
  const [firebaseAppId, setFirebaseAppId] = useState(dealerInfo.firebaseConfig.appId);

  const handleSave = (e) => {
    e.preventDefault();
    setDealerInfo({
      ...dealerInfo,
      name,
      slogan,
      phone,
      whatsapp,
      email,
      address,
      socials: {
        instagram,
        facebook,
        youtube,
        twitter: dealerInfo.socials.twitter
      },
      firebaseConfig: {
        apiKey: firebaseApiKey,
        projectId: firebaseProjectId,
        authDomain: firebaseAuthDomain,
        storageBucket: firebaseStorageBucket,
        appId: firebaseAppId,
        messagingSenderId: dealerInfo.firebaseConfig.messagingSenderId
      }
    });
    toast.success("Showroom branding and configuration settings saved!");
  };

  return (
    <div className="space-y-8 text-left">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-black text-secondary my-0">System & Branding Settings</h1>
        <p className="text-xs text-slate-400 font-medium mt-1">Configure showroom profile, contact information, social links, and Firebase SDK keys</p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-xs">
        {/* Left Side - Showroom branding & contact */}
        <div className="lg:col-span-8 bg-white rounded-[2.5rem] p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-lg font-black text-secondary my-0 border-b border-slate-50 pb-3 flex items-center gap-1.5">
            <User size={18} className="text-primary" /> Showroom Branding & Contact Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Showroom Name */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-500">Showroom Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
              />
            </div>

            {/* Slogan */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-500">Showroom Slogan</label>
              <input
                type="text"
                value={slogan}
                onChange={(e) => setSlogan(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
              />
            </div>

            {/* Telephone */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-500">Contact Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
              />
            </div>

            {/* WhatsApp */}
            <div className="space-y-1">
              <label className="font-semibold text-slate-500">WhatsApp Contact Number</label>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
              />
            </div>

            {/* Email */}
            <div className="space-y-1 sm:col-span-2">
              <label className="font-semibold text-slate-500">Public Inquiry Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
              />
            </div>

            {/* Physical Address */}
            <div className="space-y-1 sm:col-span-2">
              <label className="font-semibold text-slate-500">Showroom Physical Address</label>
              <textarea
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none resize-none"
              />
            </div>
          </div>

          <h2 className="text-base font-black text-secondary border-b border-slate-50 pb-3 pt-4 flex items-center gap-1.5">
            <Globe size={16} className="text-primary" /> Social Channels
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="space-y-1">
              <label className="font-semibold text-slate-500">Instagram Handle URL</label>
              <input
                type="url"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-500">Facebook Page URL</label>
              <input
                type="url"
                value={facebook}
                onChange={(e) => setFacebook(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-slate-500">YouTube Channel URL</label>
              <input
                type="url"
                value={youtube}
                onChange={(e) => setYoutube(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Right Side - Firebase configuration & Save */}
        <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
          <div className="bg-white rounded-[2.5rem] p-6 border border-slate-100 shadow-sm space-y-5">
            <h2 className="text-lg font-black text-secondary border-b border-slate-50 pb-3 flex items-center gap-1.5">
              <Key size={18} className="text-primary" /> Firebase Integration Ready
            </h2>
            <p className="text-[11px] text-slate-400 leading-normal">
              Keep Firebase credentials ready. Once you are ready to link a real cloud DB, update these keys to bind the auth, storage, and firestore listeners.
            </p>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="font-semibold text-slate-500">API Key</label>
                <input
                  type="password"
                  value={firebaseApiKey}
                  onChange={(e) => setFirebaseApiKey(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Project ID</label>
                <input
                  type="text"
                  value={firebaseProjectId}
                  onChange={(e) => setFirebaseProjectId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Auth Domain</label>
                <input
                  type="text"
                  value={firebaseAuthDomain}
                  onChange={(e) => setFirebaseAuthDomain(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-500">Storage Bucket</label>
                <input
                  type="text"
                  value={firebaseStorageBucket}
                  onChange={(e) => setFirebaseStorageBucket(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-500">App ID</label>
                <input
                  type="text"
                  value={firebaseAppId}
                  onChange={(e) => setFirebaseAppId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full py-4 bg-primary hover:bg-primary/95 text-white rounded-2xl font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md shadow-primary/20"
          >
            <Save size={16} /> Save Settings Config
          </button>
        </div>
      </form>
    </div>
  );
}
