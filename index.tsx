
import React, { useState, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';

// STEP 3: Get your Bin ID from your JSONBin.io dashboard and paste it here.
// FIX: Added a string type annotation to `JSON_BIN_ID` to resolve a TypeScript comparison error.
const JSON_BIN_ID: string = '68d64081ae596e708ffc49a5'; // <-- PASTE YOUR BIN ID HERE
const JSON_BIN_URL = `https://api.jsonbin.io/v3/b/${JSON_BIN_ID}`;

// This is your Master Key from the JSONBin.io "API Keys" page.
const JSON_BIN_MASTER_KEY = '$2a$10$z5zbyme50KAw9R2ME5gfP.Be2xFKIppwQCdf/MaBfEEtPJ8erNkOS';

const getFormattedDate = () => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
};

const initialContent = {
  siteStatus: {
    status: 'online', // 'online' or 'shutdown'
    message: 'Our website is currently undergoing scheduled maintenance. We should be back online shortly. Thank you for your patience.'
  },
  hero: {
    bannerImage: "https://i.imgur.com/xZRDwt9.png",
    title1: "COMMUNITY DEFENSE CENTER",
    title2: "10th Regional Community Defense Group",
    subtitle: "Army Reserve Command",
    callToAction: "SERVE YOUR COMMUNITY, SERVE YOUR COUNTRY, BE WITH US!",
  },
  announcements: {
    title: "Announcements",
    items: [
      {
        date: "October 28, 2023",
        text: "The upcoming BCMT schedule has been finalized. All applicants are advised to check their emails for the detailed instructions and requirements. Orientation will be held on November 5, 2023, at the 1004CDC headquarters."
      },
      {
        date: "October 25, 2023",
        text: "All personnel are required to attend the disaster preparedness briefing on November 2, 2023. Your participation is crucial for enhancing our community's resilience."
      }
    ]
  },
  missionVision: {
    title: "Mission & Vision",
    mission: {
      heading: "Our Mission",
      text: "To develop, organize, train, and administer reservists for the Philippine Army, fostering a ready and responsive force capable of supporting national security, disaster response, and community development within the Province of Camiguin."
    },
    vision: {
      heading: "Our Vision",
      text: "To be a model Community Defense Center, recognized for its excellence in building a strong, professional, and highly-motivated citizen army that is deeply integrated with the local community and fully committed to the service of the nation."
    }
  },
  about: {
    title: "Introduction: 1004th Community Defense Center (1004CDC)",
    sections: [
      {
        heading: "Overview & Location",
        text: "The 1004th Community Defense Center (1004CDC) is part of the Reserve Command (RESCOM), Philippine Army. It serves as the community-level hub for reserve force recruitment, training, administration, and local defense in its jurisdiction. The center is strategically located in Balbagon, Mambajao, Province of Camiguin, where it directly connects with the residents of the island province to build and sustain a reliable reserve force."
      },
      {
        heading: "Role & Mission",
        text: "Although there is no published charter specific to the 1004CDC, its core functions are aligned with those of other Community Defense Centers nationwide under RESCOM. These include:\n\nOrganizing and managing the citizen/reservist army within the province of Camiguin.\n\nConducting training programs such as Basic Citizen Military Training (BCMT), Reserve Officer Training Corps (ROTC), and other readiness-building initiatives under the National Service Training Program (NSTP).\n\nSupporting local government units in various capacities, particularly in disaster response, community development, civil-military operations, and maintaining peace and order initiatives."
      },
      {
        heading: "Significance in Camiguin",
        text: "As Camiguin is an island province, the 1004CDC plays a vital role in ensuring that a trained and organized reserve force is readily available within the locality. This proximity enhances the province’s capability for rapid mobilization during natural disasters, emergencies, and other security challenges. Beyond its operational role, the 1004CDC also functions as a bridge between the Philippine Army and the civilian population. Through its outreach, it fosters awareness of national defense, encourages volunteer reserve service, and strengthens civic responsibility among Camiguin residents."
      },
      {
        heading: "Current Activities & Public Presence",
        text: "The 1004CDC regularly initiates recruitment activities, such as announcing schedules for Basic Citizen Military Training (BCMT) for qualified individuals in the province. It has also been described as “Your Citizen Army Builder in the Province of Camiguin,” underscoring its role in public service and community partnership. Its presence in Camiguin ensures that both the military and civilian sectors remain interconnected in pursuit of security, resilience, and nation-building."
      }
    ]
  },
  news: {
    title: "News & Updates",
    articles: [
      {
        image: "https://picsum.photos/1920/1080?random=1",
        date: "October 26, 2023",
        title: "Community Outreach Program a Success",
        description: "Our recent community outreach program in Mambajao was a resounding success, providing essential services and strengthening ties with local residents. The event, held in collaboration with the local government and various non-governmental organizations, saw hundreds of community members benefiting from free medical check-ups, dental services, and legal consultations. Additionally, a feeding program was organized for children, and school supplies were distributed to students from low-income families. This initiative not only addressed immediate needs but also fostered a spirit of unity and cooperation within the community. We are grateful for the overwhelming support from our volunteers and partners and look forward to organizing more such events in the future."
      },
      {
        image: "https://picsum.photos/1920/1080?random=2",
        date: "October 15, 2023",
        title: "New Batch of Reservists Completes BCMT",
        description: "Congratulations to the newest batch of reservists who have successfully completed their Basic Citizen Military Training. We are proud to welcome them to the force. The rigorous training program, which spanned over several weeks, equipped the recruits with essential military knowledge, discipline, and physical fitness. The graduation ceremony was attended by high-ranking officials and proud family members. The new reservists will now join their respective units, ready to serve the nation and contribute to community development and disaster response efforts. Their dedication and commitment are a testament to the enduring spirit of volunteerism and patriotism in our country."
      },
      {
        image: "https://picsum.photos/1920/1080?random=3",
        date: "September 30, 2023",
        title: "Disaster Preparedness Drill Conducted",
        description: "In partnership with the local government, we conducted a comprehensive disaster preparedness drill to enhance the province's readiness for natural calamities. The drill simulated a major earthquake and tsunami, testing the response capabilities of various emergency services, including our reservist units. The exercise involved evacuation procedures, search and rescue operations, and the establishment of temporary shelters and communication centers. This proactive measure is crucial for our island province, which is vulnerable to various natural hazards. By identifying areas for improvement and strengthening inter-agency coordination, we can better protect our communities and save lives in the event of a real emergency."
      }
    ]
  },
  gallery: {
    title: "Gallery",
    images: Array.from({ length: 15 }, (_, i) => `https://picsum.photos/500/300?random=${i}`),
  },
  resources: {
      title: "Resources",
      categories: [
          {
              title: "Forms & Guides",
              items: [
                  {
                      icon: "fas fa-file-pdf text-red-500",
                      title: "Reservist Application Form",
                      description: "Download the official application form to join the reserve force.",
                      link: "#"
                  },
                  {
                      icon: "fas fa-file-alt text-blue-500",
                      title: "BCMT Information Brochure",
                      description: "Learn more about the Basic Citizen Military Training program.",
                      link: "#"
                  },
                  {
                      icon: "fas fa-file-powerpoint text-orange-500",
                      title: "Disaster Preparedness Guide",
                      description: "A guide for families and communities on how to prepare for natural disasters.",
                      link: "#"
                  },
                  {
                      icon: "fas fa-book text-green-500",
                      title: "Reservist Handbook",
                      description: "The official handbook for all members of the reserve force.",
                      link: "#"
                  }
              ]
          },
          {
              title: "Memorandums",
              years: [
                  {
                      year: "2025",
                      memos: []
                  },
                  {
                      year: "2024",
                      memos: [
                          {
                              title: "Memorandum Circular No. 2024-01",
                              description: "Guidelines for the Annual Reservist Information Update.",
                              link: "#"
                          }
                      ]
                  },
                  {
                      year: "2023",
                      memos: [
                          {
                              title: "Memorandum Circular No. 2023-05",
                              description: "Directives on Community-Based Training Programs.",
                              link: "#"
                          },
                           {
                              title: "Memorandum Circular No. 2023-04",
                              description: "Updated protocols for disaster response mobilization.",
                              link: "#"
                          }
                      ]
                  }
              ]
          }
      ]
  },
  recruitment: {
    title: "Join the Reserve Force",
    text: "Become a part of a dedicated team committed to serving the nation. We offer training, development, and the opportunity to make a real difference in your community. Whether you're a student, a professional, or just looking for a way to give back, there's a place for you here.",
  },
  contact: {
    title: "Get in Touch",
    text: "For inquiries, please visit us at our office or contact us through our official channels. We are open from Monday to Friday, 8:00 AM to 5:00 PM.",
  },
};

const ConfigurationErrorScreen = () => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(JSON.stringify(initialContent, null, 2));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    
    return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-4">
        <div className="max-w-3xl w-full bg-gray-800 p-8 rounded-lg shadow-2xl border border-yellow-500">
            <h1 className="text-3xl font-bold text-yellow-400 mb-4 text-center">
                <i className="fas fa-tools mr-3"></i>Configuration Required
            </h1>
            <p className="text-lg text-gray-300 mb-6 text-center">
                To connect this website to your live content, you need to provide a <strong className="text-yellow-400">JSONBin.io Bin ID</strong>.
            </p>
            <div className="space-y-4 text-left">
                <h2 className="text-xl font-semibold text-yellow-300 border-b border-gray-600 pb-2">Follow these steps:</h2>
                <div className="flex items-start space-x-4 p-3 bg-gray-900 rounded-md">
                    <div className="text-2xl text-yellow-400 font-bold">1</div>
                    <div>
                        <h3 className="font-semibold">Log in to JSONBin.io</h3>
                        <p className="text-sm text-gray-400">Go to <a href="https://jsonbin.io" target="_blank" rel="noopener noreferrer" className="underline hover:text-yellow-300">jsonbin.io</a> and log in to your account. Your Master Key is already in the code.</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4 p-3 bg-gray-900 rounded-md">
                    <div className="text-2xl text-yellow-400 font-bold">2</div>
                    <div>
                        <h3 className="font-semibold">Create a New Bin & Paste Content</h3>
                        <p className="text-sm text-gray-400 mb-2">On your dashboard, click "Create New Bin". JSONBin.io now requires initial content, so you can't leave it empty. Copy the code below and paste it into the editor.</p>
                         <div className="relative bg-gray-950 rounded-md my-2">
                            <button 
                                onClick={handleCopy}
                                className="absolute top-2 right-2 bg-gray-600 hover:bg-yellow-500 text-white font-bold py-1 px-2 rounded text-xs z-10"
                            >
                                {copied ? <><i className="fas fa-check mr-1"></i>Copied!</> : <><i className="fas fa-copy mr-1"></i>Copy</>}
                            </button>
                            <pre className="text-xs text-gray-300 overflow-auto max-h-40 p-2 pt-8">
                                <code>{JSON.stringify(initialContent, null, 2)}</code>
                            </pre>
                        </div>
                        <p className="text-xs text-orange-400 mt-2">After pasting, click the blue "Create Bin" button.</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4 p-3 bg-gray-900 rounded-md">
                    <div className="text-2xl text-yellow-400 font-bold">3</div>
                    <div>
                        <h3 className="font-semibold">Copy the Bin ID</h3>
                        <p className="text-sm text-gray-400">After creating the bin, look at the URL in your browser. It will look like: <code className="bg-gray-700 text-yellow-300 px-1 rounded">https://jsonbin.io/60c72b2f989...</code>. The long string of characters at the end is your Bin ID. Copy it.</p>
                    </div>
                </div>
                 <div className="flex items-start space-x-4 p-3 bg-gray-900 rounded-md">
                    <div className="text-2xl text-yellow-400 font-bold">4</div>
                    <div>
                        <h3 className="font-semibold">Paste the ID into the Code</h3>
                        <p className="text-sm text-gray-400">Open the <code className="bg-gray-700 text-yellow-300 px-1 rounded">index.tsx</code> file and paste the ID you copied into the `JSON_BIN_ID` constant near the top of the file.</p>
                    </div>
                </div>
            </div>
            <p className="mt-6 text-center text-sm text-gray-500">Once you paste the ID and save the file, this page will reload automatically.</p>
        </div>
    </div>
    )
};

const LoginModal = ({ error, username, setUsername, password, setPassword, handleLogin, onCancel }) => (
  <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
    <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-sm">
      <h2 className="text-2xl font-bold mb-6 text-center text-yellow-400">Developer Login</h2>
      {error && <p className="bg-red-500 text-white p-2 rounded mb-4 text-center">{error}</p>}
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-full p-3 mb-4 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-3 mb-4 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
      />
      <button
        onClick={handleLogin}
        className="w-full bg-yellow-500 text-gray-900 font-bold py-3 rounded hover:bg-yellow-400 transition-colors"
      >
        Login
      </button>
      <button
        onClick={onCancel}
        className="w-full mt-2 text-gray-400 hover:text-white"
      >
        Cancel
      </button>
    </div>
  </div>
);

const AdminPanel = ({ editedContent, handleContentChange, handleAddItem, handleRemoveItem, onSave, onCancel, onLogout, onReset, isSaving }) => {
    const [activeTab, setActiveTab] = useState('hero');

    const tabs = [
        { id: 'hero', name: 'Hero' },
        { id: 'announcements', name: 'Announcements' },
        { id: 'missionVision', name: 'Mission & Vision' },
        { id: 'about', name: 'About Us' },
        { id: 'news', name: 'News & Updates' },
        { id: 'gallery', name: 'Gallery' },
        { id: 'resources', name: 'Resources' },
        { id: 'recruitment', name: 'Recruitment' },
        { id: 'contact', name: 'Contact' },
        { id: 'status', name: 'Site Status' },
    ];

    const renderContent = () => {
        if (!editedContent) return null;
        switch (activeTab) {
            case 'hero':
                return (
                    <div className="p-4 border border-gray-700 rounded">
                        <h3 className="text-xl font-semibold mb-2 text-yellow-300">Hero Section</h3>
                        <label className="block text-sm font-medium text-gray-300">Banner Image URL</label>
                        <input type="text" value={editedContent.hero.bannerImage || ''} onChange={(e) => handleContentChange(['hero', 'bannerImage'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        <label className="block text-sm font-medium text-gray-300 mt-2">Title 1</label>
                        <input type="text" value={editedContent.hero.title1} onChange={(e) => handleContentChange(['hero', 'title1'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        <label className="block text-sm font-medium text-gray-300 mt-2">Title 2</label>
                        <input type="text" value={editedContent.hero.title2} onChange={(e) => handleContentChange(['hero', 'title2'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        <label className="block text-sm font-medium text-gray-300 mt-2">Subtitle</label>
                        <input type="text" value={editedContent.hero.subtitle} onChange={(e) => handleContentChange(['hero', 'subtitle'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        <label className="block text-sm font-medium text-gray-300 mt-2">Call to Action</label>
                        <input type="text" value={editedContent.hero.callToAction} onChange={(e) => handleContentChange(['hero', 'callToAction'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                    </div>
                );
            case 'announcements':
                return (
                    <div className="p-4 border border-gray-700 rounded">
                        <h3 className="text-xl font-semibold mb-2 text-yellow-300">Announcements Section</h3>
                        <label className="block text-sm font-medium text-gray-300">Title</label>
                        <input type="text" value={editedContent.announcements.title} onChange={(e) => handleContentChange(['announcements', 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        {editedContent.announcements.items.map((item, index) => (
                            <div key={index} className="mt-4 p-4 border border-gray-600 rounded">
                                <div className="flex justify-between items-center mb-2">
                                <h4 className="text-lg font-semibold text-gray-200">Announcement {index+1}</h4>
                                <button onClick={() => handleRemoveItem(['announcements', 'items'], index)} className="text-red-500 hover:text-red-400 text-sm font-bold">REMOVE</button>
                                </div>
                                <label className="block text-sm font-medium text-gray-300 mt-2">Date</label>
                                <input type="text" value={item.date} onChange={(e) => handleContentChange(['announcements', 'items', index, 'date'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                                <label className="block text-sm font-medium text-gray-300 mt-2">Text</label>
                                <textarea value={item.text} onChange={(e) => handleContentChange(['announcements', 'items', index, 'text'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600" rows={3}></textarea>
                            </div>
                        ))}
                        <button onClick={() => handleAddItem(['announcements', 'items'], {date: 'New Date', text: 'New announcement text.'})} className="w-full mt-4 bg-blue-500 text-white font-bold py-2 rounded hover:bg-blue-400 transition-colors">Add New Announcement</button>
                    </div>
                );
            case 'missionVision':
                return (
                    <div className="p-4 border border-gray-700 rounded">
                        <h3 className="text-xl font-semibold mb-2 text-yellow-300">Mission & Vision Section</h3>
                        <label className="block text-sm font-medium text-gray-300">Title</label>
                        <input type="text" value={editedContent.missionVision.title} onChange={(e) => handleContentChange(['missionVision', 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-300">Mission Heading</label>
                            <input type="text" value={editedContent.missionVision.mission.heading} onChange={(e) => handleContentChange(['missionVision', 'mission', 'heading'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                            <label className="block text-sm font-medium text-gray-300 mt-2">Mission Text</label>
                            <textarea value={editedContent.missionVision.mission.text} onChange={(e) => handleContentChange(['missionVision', 'mission', 'text'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600" rows={4}></textarea>
                        </div>
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-300">Vision Heading</label>
                            <input type="text" value={editedContent.missionVision.vision.heading} onChange={(e) => handleContentChange(['missionVision', 'vision', 'heading'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                            <label className="block text-sm font-medium text-gray-300 mt-2">Vision Text</label>
                            <textarea value={editedContent.missionVision.vision.text} onChange={(e) => handleContentChange(['missionVision', 'vision', 'text'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600" rows={4}></textarea>
                        </div>
                    </div>
                );
            case 'about':
                return (
                    <div className="p-4 border border-gray-700 rounded">
                        <h3 className="text-xl font-semibold mb-2 text-yellow-300">About Us Section</h3>
                        <label className="block text-sm font-medium text-gray-300">Title</label>
                        <input type="text" value={editedContent.about.title} onChange={(e) => handleContentChange(['about', 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        {editedContent.about.sections.map((section, index) => (
                            <div key={index} className="mt-4">
                                <label className="block text-sm font-medium text-gray-300">Heading {index+1}</label>
                                <input type="text" value={section.heading} onChange={(e) => handleContentChange(['about', 'sections', index, 'heading'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                                <label className="block text-sm font-medium text-gray-300 mt-2">Text {index+1}</label>
                                <textarea value={section.text} onChange={(e) => handleContentChange(['about', 'sections', index, 'text'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600" rows={4}></textarea>
                            </div>
                        ))}
                    </div>
                );
            case 'news':
                return (
                    <div className="p-4 border border-gray-700 rounded">
                        <h3 className="text-xl font-semibold mb-2 text-yellow-300">News & Updates Section</h3>
                        <label className="block text-sm font-medium text-gray-300">Title</label>
                        <input type="text" value={editedContent.news.title} onChange={(e) => handleContentChange(['news', 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        {editedContent.news.articles.map((article, index) => (
                            <div key={index} className="mt-4 p-4 border border-gray-600 rounded">
                                <div className="flex justify-between items-center mb-2">
                                <h4 className="text-lg font-semibold text-gray-200">Article {index+1}</h4>
                                <button onClick={() => handleRemoveItem(['news', 'articles'], index)} className="text-red-500 hover:text-red-400 text-sm font-bold">REMOVE</button>
                                </div>
                                <label className="block text-sm font-medium text-gray-300">Image URL</label>
                                <input type="text" value={article.image} onChange={(e) => handleContentChange(['news', 'articles', index, 'image'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                                <label className="block text-sm font-medium text-gray-300 mt-2">Date</label>
                                <input type="text" value={article.date} onChange={(e) => handleContentChange(['news', 'articles', index, 'date'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                                <label className="block text-sm font-medium text-gray-300 mt-2">Title</label>
                                <input type="text" value={article.title} onChange={(e) => handleContentChange(['news', 'articles', index, 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                                <label className="block text-sm font-medium text-gray-300 mt-2">Description</label>
                                <textarea value={article.description} onChange={(e) => handleContentChange(['news', 'articles', index, 'description'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600" rows={3}></textarea>
                            </div>
                        ))}
                        <button onClick={() => handleAddItem(['news', 'articles'], {image: 'https://picsum.photos/1920/1080', date: getFormattedDate(), title: 'New Article Title', description: 'New article description.'})} className="w-full mt-4 bg-blue-500 text-white font-bold py-2 rounded hover:bg-blue-400 transition-colors">Add New Article</button>
                    </div>
                );
            case 'gallery':
                return (
                    <div className="p-4 border border-gray-700 rounded">
                        <h3 className="text-xl font-semibold mb-2 text-yellow-300">Gallery Section</h3>
                        <label className="block text-sm font-medium text-gray-300">Title</label>
                        <input type="text" value={editedContent.gallery.title} onChange={(e) => handleContentChange(['gallery', 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        <div className="mt-4 grid grid-cols-2 gap-4">
                        {editedContent.gallery.images.map((imageUrl, index) => (
                            <div key={index} className="p-2 border border-gray-600 rounded">
                                <img src={imageUrl} alt={`Gallery image ${index + 1}`} className="w-full h-24 object-cover rounded mb-2"/>
                                <input type="text" value={imageUrl} onChange={(e) => handleContentChange(['gallery', 'images', index], e.target.value)} className="w-full p-2 text-sm bg-gray-600 rounded border border-gray-500"/>
                                <button onClick={() => handleRemoveItem(['gallery', 'images'], index)} className="w-full mt-2 text-red-500 hover:text-red-400 text-sm font-bold">REMOVE IMAGE</button>
                            </div>
                        ))}
                        </div>
                        <button onClick={() => handleAddItem(['gallery', 'images'], 'https://picsum.photos/500/300')} className="w-full mt-4 bg-blue-500 text-white font-bold py-2 rounded hover:bg-blue-400 transition-colors">Add New Image</button>
                    </div>
                );
            case 'resources':
                return (
                    <div className="p-4 border border-gray-700 rounded">
                        <h3 className="text-xl font-semibold mb-2 text-yellow-300">Resources Section</h3>
                        <label className="block text-sm font-medium text-gray-300">Main Title</label>
                        <input type="text" value={editedContent.resources.title} onChange={(e) => handleContentChange(['resources', 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        {editedContent.resources.categories.map((category, catIndex) => (
                            <div key={catIndex} className="mt-6 p-4 border border-gray-600 rounded">
                                <h4 className="text-lg font-semibold text-yellow-200 mb-2">Category: {category.title}</h4>
                                <label className="block text-sm font-medium text-gray-300">Category Title</label>
                                <input type="text" value={category.title} onChange={(e) => handleContentChange(['resources', 'categories', catIndex, 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>

                                {category.items && category.items.map((item, itemIndex) => (
                                    <div key={itemIndex} className="mt-4 p-3 border border-gray-500 rounded">
                                    <div className="flex justify-between items-center mb-2">
                                        <h5 className="text-md font-semibold text-gray-200">Resource {itemIndex+1}</h5>
                                        <button onClick={() => handleRemoveItem(['resources', 'categories', catIndex, 'items'], itemIndex)} className="text-red-500 hover:text-red-400 text-xs font-bold">REMOVE</button>
                                        </div>
                                        <label className="block text-sm font-medium text-gray-300">Icon (Font Awesome classes)</label>
                                        <input type="text" value={item.icon} onChange={(e) => handleContentChange(['resources', 'categories', catIndex, 'items', itemIndex, 'icon'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                                        <label className="block text-sm font-medium text-gray-300 mt-2">Title</label>
                                        <input type="text" value={item.title} onChange={(e) => handleContentChange(['resources', 'categories', catIndex, 'items', itemIndex, 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                                        <label className="block text-sm font-medium text-gray-300 mt-2">Description</label>
                                        <textarea value={item.description} onChange={(e) => handleContentChange(['resources', 'categories', catIndex, 'items', itemIndex, 'description'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600" rows={2}></textarea>
                                        <label className="block text-sm font-medium text-gray-300 mt-2">Download Link</label>
                                        <input type="text" value={item.link} onChange={(e) => handleContentChange(['resources', 'categories', catIndex, 'items', itemIndex, 'link'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                                    </div>
                                ))}
                                {category.items && <button onClick={() => handleAddItem(['resources', 'categories', catIndex, 'items'], {icon: 'fas fa-file', title: 'New Resource', description: 'New resource description.', link: '#'})} className="w-full mt-4 bg-blue-500 text-white font-bold py-2 rounded hover:bg-blue-400 transition-colors">Add New Resource</button>}

                                {category.years && category.years.map((year, yearIndex) => (
                                <div key={yearIndex} className="mt-4 p-3 border border-gray-500 rounded">
                                    <h5 className="text-md font-semibold text-gray-200">Year: {year.year}</h5>
                                    {year.memos.map((memo, memoIndex) => (
                                    <div key={memoIndex} className="mt-4 p-3 border border-gray-500 rounded">
                                        <div className="flex justify-between items-center mb-2">
                                            <h6 className="text-sm font-semibold text-gray-300">Memo {memoIndex + 1}</h6>
                                            <button onClick={() => handleRemoveItem(['resources', 'categories', catIndex, 'years', yearIndex, 'memos'], memoIndex)} className="text-red-500 hover:text-red-400 text-xs font-bold">REMOVE</button>
                                        </div>
                                        <label className="block text-sm font-medium text-gray-300 mt-2">Title</label>
                                        <input type="text" value={memo.title} onChange={(e) => handleContentChange(['resources', 'categories', catIndex, 'years', yearIndex, 'memos', memoIndex, 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                                        <label className="block text-sm font-medium text-gray-300 mt-2">Description</label>
                                        <textarea value={memo.description} onChange={(e) => handleContentChange(['resources', 'categories', catIndex, 'years', yearIndex, 'memos', memoIndex, 'description'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600" rows={2}></textarea>
                                        <label className="block text-sm font-medium text-gray-300 mt-2">Download Link</label>
                                        <input type="text" value={memo.link} onChange={(e) => handleContentChange(['resources', 'categories', catIndex, 'years', yearIndex, 'memos', memoIndex, 'link'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                                    </div>
                                    ))}
                                    <button onClick={() => handleAddItem(['resources', 'categories', catIndex, 'years', yearIndex, 'memos'], {title: 'New Memo', description: 'New memo description.', link: '#'})} className="w-full mt-4 bg-blue-500 text-white font-bold py-2 rounded hover:bg-blue-400 transition-colors">Add New Memo to {year.year}</button>
                                </div>
                                ))}
                            </div>
                        ))}
                    </div>
                );
            case 'recruitment':
                return (
                    <div className="p-4 border border-gray-700 rounded">
                        <h3 className="text-xl font-semibold mb-2 text-yellow-300">Recruitment Section</h3>
                        <label className="block text-sm font-medium text-gray-300">Title</label>
                        <input type="text" value={editedContent.recruitment.title} onChange={(e) => handleContentChange(['recruitment', 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        <label className="block text-sm font-medium text-gray-300 mt-2">Text</label>
                        <textarea value={editedContent.recruitment.text} onChange={(e) => handleContentChange(['recruitment', 'text'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600" rows={4}></textarea>
                    </div>
                );
            case 'contact':
                return (
                    <div className="p-4 border border-gray-700 rounded">
                        <h3 className="text-xl font-semibold mb-2 text-yellow-300">Contact Section</h3>
                        <label className="block text-sm font-medium text-gray-300">Title</label>
                        <input type="text" value={editedContent.contact.title} onChange={(e) => handleContentChange(['contact', 'title'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"/>
                        <label className="block text-sm font-medium text-gray-300 mt-2">Text</label>
                        <textarea value={editedContent.contact.text} onChange={(e) => handleContentChange(['contact', 'text'], e.target.value)} className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600" rows={4}></textarea>
                    </div>
                );
            case 'status':
                return (
                    <div className="p-4 border border-gray-700 rounded">
                        <h3 className="text-xl font-semibold mb-4 text-yellow-300">Site Status</h3>
                        <p className="text-gray-400 mb-4">Control whether the site is live or in maintenance mode.</p>
                        <div className="flex space-x-4 mb-4">
                            <button
                                onClick={() => handleContentChange(['siteStatus', 'status'], 'online')}
                                className={`w-full py-3 px-6 rounded font-bold transition-colors ${editedContent.siteStatus.status === 'online' ? 'bg-green-600 text-white' : 'bg-gray-600 hover:bg-green-700'}`}
                            >
                                <i className="fas fa-check-circle mr-2"></i> Online Site
                            </button>
                            <button
                                onClick={() => handleContentChange(['siteStatus', 'status'], 'shutdown')}
                                className={`w-full py-3 px-6 rounded font-bold transition-colors ${editedContent.siteStatus.status === 'shutdown' ? 'bg-red-600 text-white' : 'bg-gray-600 hover:bg-red-700'}`}
                            >
                                <i className="fas fa-power-off mr-2"></i> Shut Down Site
                            </button>
                        </div>
                        <div>
                           <label className="block text-sm font-medium text-gray-300 mt-4">Maintenance Message</label>
                           <textarea
                                value={editedContent.siteStatus.message}
                                onChange={(e) => handleContentChange(['siteStatus', 'message'], e.target.value)}
                                className="w-full p-2 mt-1 bg-gray-700 rounded border border-gray-600"
                                rows={4}
                                disabled={editedContent.siteStatus.status === 'online'}
                           ></textarea>
                           {editedContent.siteStatus.status === 'online' && <p className="text-xs text-gray-500 mt-1">You can edit this message when the site is in shutdown mode.</p>}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl h-5/6 flex flex-col">
                <div className="flex-shrink-0 p-4 sm:p-6 border-b border-gray-700">
                    <h2 className="text-2xl font-bold text-center text-yellow-400">Admin Panel</h2>
                </div>

                <div className="flex-shrink-0 px-4 sm:px-6 border-b border-gray-700">
                    <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm focus:outline-none ${
                                    activeTab === tab.id
                                        ? 'border-yellow-500 text-yellow-400'
                                        : 'border-transparent text-gray-400 hover:text-white hover:border-gray-500'
                                }`}
                            >
                                {tab.name}
                            </button>
                        ))}
                    </nav>
                </div>
                
                <div className="flex-grow overflow-y-auto p-4 sm:p-6">
                    {renderContent()}
                </div>

                <div className="flex-shrink-0 flex justify-between items-center p-4 bg-gray-800 border-t border-gray-700 rounded-b-lg">
                    <button onClick={onReset} disabled={isSaving} className="bg-orange-600 text-white font-bold py-2 px-6 rounded hover:bg-orange-500 transition-colors disabled:bg-orange-800 disabled:cursor-not-allowed">
                        {isSaving ? 'Saving...' : 'Reset to Default'}
                    </button>
                    <div className="flex items-center space-x-4">
                        <button onClick={onSave} disabled={isSaving} className="bg-green-500 text-white font-bold py-2 px-6 rounded hover:bg-green-400 transition-colors disabled:bg-green-800 disabled:cursor-not-allowed">
                             {isSaving ? 'Saving...' : 'Save'}
                        </button>
                        <button onClick={onCancel} disabled={isSaving} className="bg-gray-600 text-white font-bold py-2 px-6 rounded hover:bg-gray-500 transition-colors disabled:bg-gray-800 disabled:cursor-not-allowed">Cancel</button>
                        <button onClick={onLogout} disabled={isSaving} className="bg-red-500 text-white font-bold py-2 px-6 rounded hover:bg-red-400 transition-colors disabled:bg-red-800 disabled:cursor-not-allowed">Logout</button>
                    </div>
                </div>
            </div>
        </div>
    );
};


const ArticleModal = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="w-full aspect-video bg-black rounded-t-lg mb-4">
            <img src={article.image} alt={article.title} className="w-full h-full object-contain" />
        </div>
        <h2 className="text-2xl font-bold mb-2 text-yellow-400">{article.title}</h2>
        <p className="text-sm text-gray-400 mb-4">{article.date}</p>
        <div className="text-gray-300 leading-relaxed text-justify space-y-4">
          {article.description.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-6 w-full bg-yellow-500 text-gray-900 font-bold py-2 rounded hover:bg-yellow-400 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};

const Notification = ({ notification, onDismiss }) => {
    useEffect(() => {
        if (notification) {
            const timer = setTimeout(() => {
                onDismiss();
            }, 5000); // Increased duration for better readability
            return () => clearTimeout(timer);
        }
    }, [notification, onDismiss]);

    if (!notification) return null;

    const baseClasses = "fixed bottom-5 left-1/2 -translate-x-1/2 text-white px-6 py-3 rounded-lg shadow-lg z-[60] flex items-center space-x-4";
    const typeClasses = {
        info: 'bg-blue-600',
        success: 'bg-green-600',
        error: 'bg-red-600',
    };

    return (
        <div className={`${baseClasses} ${typeClasses[notification.type]}`} role="alert">
            <span>{notification.message}</span>
            <button onClick={onDismiss} className="text-xl font-bold leading-none">&times;</button>
        </div>
    );
};

const MaintenanceScreen = ({ message }) => (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-4">
        <div className="max-w-2xl w-full text-center">
            <div className="text-8xl text-yellow-400 mb-6">
                <i className="fas fa-cogs animate-spin" style={{ animationDuration: '3s' }}></i>
            </div>
            <h1 className="text-4xl font-bold text-yellow-400 mb-4">
                Under Maintenance
            </h1>
            <p className="text-lg text-gray-300">
                {message}
            </p>
        </div>
    </div>
);


const App = () => {
  const [activeLink, setActiveLink] = useState('home');
  const [view, setView] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [content, setContent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [editedContent, setEditedContent] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [imagesPerPage, setImagesPerPage] = useState(5);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [openYear, setOpenYear] = useState(null);
  const [notification, setNotification] = useState(null);
  const [isConfigured, setIsConfigured] = useState(true);
  const [currentNewsSlide, setCurrentNewsSlide] = useState(0);

  const totalImages = content?.gallery.images.length ?? 0;
  const totalPages = totalImages > 0 ? Math.ceil(totalImages / imagesPerPage) : 0;
  
  const sortedNewsArticles = useMemo(() => {
    if (!content?.news?.articles) return [];
    return [...content.news.articles]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [content?.news?.articles]);
  
  const latestArticle = sortedNewsArticles.length > 0 ? sortedNewsArticles[0] : null;
  const olderArticles = sortedNewsArticles.length > 1 ? sortedNewsArticles.slice(1) : [];

  useEffect(() => {
      const fetchContent = async () => {
          if (JSON_BIN_ID === 'REPLACE_WITH_YOUR_BIN_ID' || JSON_BIN_ID === '') {
              setIsConfigured(false);
              setIsLoading(false);
              return;
          }
          
          setIsConfigured(true);
          setIsLoading(true);

          try {
              const response = await fetch(`${JSON_BIN_URL}/latest`, {
                  headers: {
                      'X-Master-Key': JSON_BIN_MASTER_KEY
                  }
              });

              if (!response.ok) {
                  let errorMessage = 'Failed to fetch content.';
                  try {
                      const errorData = await response.json();
                      if (response.status === 404 && errorData.message?.toLowerCase().includes("not found")) {
                           errorMessage = "Bin not found. Please check that your Bin ID is correct in the code.";
                      } else {
                           errorMessage = errorData.message || errorMessage;
                      }
                  } catch (jsonError) {
                      errorMessage = response.statusText;
                  }
                  throw new Error(errorMessage);
              }
              
              const data = await response.json();
              
              if (data.record && Object.keys(data.record).length > 0) {
                  // Ensure siteStatus exists for backward compatibility
                  const fetchedContent = { ...initialContent, ...data.record };
                  if (!fetchedContent.siteStatus) {
                    fetchedContent.siteStatus = initialContent.siteStatus;
                  }
                  setContent(fetchedContent);
              } else {
                  setContent(initialContent);
                  setNotification({ message: 'Cloud storage is empty. Displaying default content.', type: 'info' });
              }

          } catch (e) {
              console.error(e);
              setContent(initialContent);
              setNotification({ message: `Could not load live content: ${e.message}. Displaying default version.`, type: 'error' });
          } finally {
              setIsLoading(false);
          }
      };
      fetchContent();
  }, []);


  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setImagesPerPage(1);
      else if (window.innerWidth < 1024) setImagesPerPage(3);
      else setImagesPerPage(5);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (currentPage >= totalPages && totalPages > 0) {
        setCurrentPage(totalPages - 1);
    }
  }, [totalPages, currentPage]);

  useEffect(() => {
    if (totalPages > 1) {
      const interval = setInterval(() => {
        setCurrentPage(prevPage => (prevPage + 1) % totalPages);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [totalPages]);
  
  useEffect(() => {
    if (olderArticles.length > 1) {
        const newsInterval = setInterval(() => {
            setCurrentNewsSlide(prev => (prev + 1) % olderArticles.length);
        }, 5000);
        return () => clearInterval(newsInterval);
    }
  }, [olderArticles.length]);


  const navLinks = useMemo(() => [
    { id: 'home', title: 'HOME' },
    { id: 'missionVision', title: 'MISSION & VISION' },
    { id: 'about', title: 'ABOUT US' },
    { id: 'news', title: 'NEWS'},
    { id: 'gallery', title: 'GALLERY' },
    { id: 'resources', title: 'RESOURCES' },
  ], []);

  const handleNavClick = (linkId) => {
    setIsMenuOpen(false);
    setActiveLink(linkId);
    if (linkId === 'about' || linkId === 'resources' || linkId === 'missionVision') {
      setView(linkId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (view !== 'home') {
        setView('home');
        setTimeout(() => {
          document.getElementById(linkId)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.getElementById(linkId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };
  
  const handleLogin = () => {
    if (username === 'CMMC' && password === '2662') {
      setIsLoggedIn(true);
      setShowLogin(false);
      setShowAdmin(true);
      setError('');
      setEditedContent(JSON.parse(JSON.stringify(content)));
    } else {
      setError('Invalid username or password.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowAdmin(false);
    setUsername('');
    setPassword('');
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
        const response = await fetch(JSON_BIN_URL, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'X-Master-Key': JSON_BIN_MASTER_KEY,
            },
            body: JSON.stringify(editedContent),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to save content to the cloud.');
        }
        setContent(editedContent);
        setShowAdmin(false);
        setNotification({ message: 'Changes saved live! They are now visible to all visitors.', type: 'success' });
    } catch (e) {
        console.error("Could not save content", e);
        setNotification({ message: `Error saving changes: ${e.message}`, type: 'error' });
    } finally {
        setIsSaving(false);
    }
  };

  const handleResetContent = async () => {
      if (window.confirm('Are you sure you want to reset all content to the original defaults? This will be live for all users.')) {
          setIsSaving(true);
          try {
              const response = await fetch(JSON_BIN_URL, {
                  method: 'PUT',
                  headers: {
                      'Content-Type': 'application/json',
                      'X-Master-Key': JSON_BIN_MASTER_KEY,
                  },
                  body: JSON.stringify(initialContent),
              });
              if (!response.ok) {
                  const errorData = await response.json();
                  throw new Error(errorData.message || 'Failed to reset content.');
              }
              const newContent = JSON.parse(JSON.stringify(initialContent));
              setContent(newContent);
              setEditedContent(newContent); 
              setNotification({ message: 'Content has been reset to default.', type: 'success' });
          } catch (e) {
              console.error("Could not reset content", e);
              setNotification({ message: `Error resetting content: ${e.message}`, type: 'error' });
          } finally {
              setIsSaving(false);
          }
      }
  };

  // FIX: Added explicit types to `path` and `value` to correct TypeScript inference errors.
  const handleContentChange = (path: (string | number)[], value: string) => {
      setEditedContent(prev => {
          const newContent = JSON.parse(JSON.stringify(prev));
          let current = newContent;
          for (let i = 0; i < path.length - 1; i++) {
              current = current[path[i]];
          }
          current[path[path.length - 1]] = value;
          return newContent;
      });
  };

  const handleAddItem = (path, newItem) => {
      setEditedContent(prev => {
          const newContent = JSON.parse(JSON.stringify(prev));
          let current = newContent;
          for (let i = 0; i < path.length - 1; i++) {
              current = current[path[i]];
          }
          current[path[path.length - 1]].push(newItem);
          return newContent;
      });
  };

  const handleRemoveItem = (path, index) => {
      setEditedContent(prev => {
          const newContent = JSON.parse(JSON.stringify(prev));
          let current = newContent;
          for (let i = 0; i < path.length - 1; i++) {
              current = current[path[i]];
          }
          current[path[path.length - 1]].splice(index, 1);
          return newContent;
      });
  };

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
  };

  const handleCloseModal = () => {
    setSelectedArticle(null);
  };
  
  const handleAdminTrigger = () => {
    if (!isLoggedIn) {
        setShowLogin(true);
    } else {
        setEditedContent(JSON.parse(JSON.stringify(content)));
        setShowAdmin(true);
    }
  };

  if (!isConfigured) {
      return <ConfigurationErrorScreen />;
  }

  if (isLoading || !content) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-yellow-500 mx-auto"></div>
          <p className="text-white text-lg mt-4">Loading Live Content...</p>
        </div>
      </div>
    );
  }

// FIX: Corrected the PageView component definition. `React.FC` no longer includes `children` by default in newer TypeScript definitions. Using `React.PropsWithChildren` ensures the component correctly accepts children props, resolving the compile errors.
const PageView: React.FC<React.PropsWithChildren> = ({ children }) => <div className="p-4 md:p-8 lg:p-12">{children}</div>;
  
  const renderView = () => {
    if (view === 'about') {
        return (
            <PageView>
                <div id="about" className="py-12 bg-gray-900">
                  <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8 text-yellow-400">{content.about.title}</h2>
                    <div className="space-y-8">
                      {content.about.sections.map((section, index) => (
                        <div key={index} className="bg-gray-800 p-6 rounded-lg shadow-lg">
                          <h3 className="text-2xl font-semibold mb-3 text-yellow-300">{section.heading}</h3>
                          <div className="text-gray-300 leading-relaxed text-justify space-y-4">
                             {section.text.split('\n').map((paragraph, pIndex) => (
                                <p key={pIndex}>{paragraph.trim()}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
            </PageView>
        );
    }
    if (view === 'missionVision') {
         return (
            <PageView>
                <div id="mission-vision" className="py-12 bg-gray-800">
                  <div className="max-w-5xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12 text-yellow-400">{content.missionVision.title}</h2>
                    <div className="grid md:grid-cols-2 gap-10 text-center">
                      <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
                        <i className="fas fa-bullseye fa-3x text-yellow-400 mb-4"></i>
                        <h3 className="text-2xl font-bold mb-3 text-yellow-300">{content.missionVision.mission.heading}</h3>
                        <p className="text-gray-300 leading-relaxed">{content.missionVision.mission.text}</p>
                      </div>
                      <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
                        <i className="fas fa-eye fa-3x text-yellow-400 mb-4"></i>
                        <h3 className="text-2xl font-bold mb-3 text-yellow-300">{content.missionVision.vision.heading}</h3>
                        <p className="text-gray-300 leading-relaxed">{content.missionVision.vision.text}</p>
                      </div>
                    </div>
                  </div>
                </div>
            </PageView>
        );
    }
    if (view === 'resources') {
      return (
        <PageView>
          <div id="resources" className="py-12 bg-gray-900">
            <div className="max-w-5xl mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12 text-yellow-400">{content.resources.title}</h2>
              <div className="space-y-12">
                {content.resources.categories.map((category, catIndex) => (
                  <div key={catIndex}>
                    <h3 className="text-2xl font-semibold text-yellow-300 mb-6 border-b-2 border-yellow-500 pb-2">{category.title}</h3>
                    {category.items && (
                      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                        {category.items.map((item, itemIndex) => (
                          <a href={item.link} key={itemIndex} className="bg-gray-800 p-6 rounded-lg shadow-lg flex items-start space-x-4 hover:bg-gray-700 transition-colors">
                            <i className={`${item.icon} text-3xl w-8 text-center`}></i>
                            <div>
                              <h4 className="font-bold text-lg text-white">{item.title}</h4>
                              <p className="text-gray-400 text-sm">{item.description}</p>
                            </div>
                          </a>
                        ))}
                      </div>
                    )}
                    {category.years && (
                       <div className="space-y-4">
                          {category.years.map((yearData, yearIndex) => (
                          <div key={yearIndex} className="bg-gray-800 rounded-lg overflow-hidden">
                              <button onClick={() => setOpenYear(openYear === yearData.year ? null : yearData.year)} className="w-full text-left p-4 bg-gray-700 hover:bg-gray-600 flex justify-between items-center">
                                  <span className="text-lg font-bold text-white">{yearData.year} Memorandums</span>
                                  <i className={`fas fa-chevron-down transition-transform ${openYear === yearData.year ? 'rotate-180' : ''}`}></i>
                              </button>
                              {openYear === yearData.year && (
                                  <div className="p-4 space-y-3">
                                  {yearData.memos.length > 0 ? (
                                      yearData.memos.map((memo, memoIndex) => (
                                          <a href={memo.link} key={memoIndex} className="block bg-gray-900 p-4 rounded-md hover:bg-gray-700 transition-colors">
                                              <h5 className="font-semibold text-yellow-400">{memo.title}</h5>
                                              <p className="text-sm text-gray-300 mt-1">{memo.description}</p>
                                          </a>
                                      ))
                                  ) : (
                                    <p className="text-gray-400 px-4">No memorandums available for this year.</p>
                                  )}
                                  </div>
                              )}
                          </div>
                          ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PageView>
      );
    }
    // Default view is 'home'
    return (
      <>
        <header id="home" className="hero-bg h-screen flex flex-col items-center justify-center text-center p-4">
          {content.hero.bannerImage && <img src={content.hero.bannerImage} alt="1004th CDC Banner Logo" className="w-52 md:w-64 lg:w-80 h-auto mb-8 animate-fade-in" />}
          <h1 className="stencil-font font-bold leading-tight">
            <span className="block text-yellow-400 text-4xl md:text-6xl lg:text-7xl whitespace-nowrap">{content.hero.title1}</span>
            <span className="block text-2xl md:text-3xl lg:text-4xl mt-2">{content.hero.title2}</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto my-6">{content.hero.subtitle}</p>
          <a href="#recruitment" className="bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-400 transition-transform transform hover:scale-105">
            {content.hero.callToAction}
          </a>
        </header>

        <section id="announcements" className="py-12 bg-gray-800">
          <div className="max-w-4xl mx-auto px-4">
            <div className="bg-[#2C5F34] text-white rounded-lg shadow-2xl overflow-hidden animate-pulse-border">
                <div className="p-6 text-center border-b-2 border-yellow-500">
                    <h2 className="stencil-font text-3xl md:text-4xl font-bold tracking-widest flex items-center justify-center gap-x-3">
                        <img src="https://i.imgur.com/Qh8x9hh.png" alt="Announcement Icon" className="h-8 md:h-10" />
                        <span>ANNOUNCEMENT</span>
                    </h2>
                    <p className="stencil-font text-lg md:text-xl tracking-wider mt-1">{content.announcements.title}</p>
                </div>
                <div className="p-6 sm:p-8">
                    <div className="space-y-6">
                    {content.announcements.items.map((item, index) => (
                        <div key={index} className="bg-black bg-opacity-20 p-6 rounded-lg shadow-inner border-l-4 border-yellow-500 transition-all duration-300 hover:bg-opacity-30 hover:shadow-lg">
                            <p className="text-sm text-yellow-400 font-semibold mb-2">{item.date}</p>
                            <p className="text-white text-justify leading-relaxed">{item.text}</p>
                        </div>
                    ))}
                    </div>
                </div>
            </div>
          </div>
        </section>

        <section id="news" className="py-8 md:py-12 bg-gray-900">
            <div className="max-w-6xl mx-auto px-4">
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-yellow-400">{content.news.title}</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Latest Article Column */}
                    {latestArticle && (
                        <div className="bg-gray-800 rounded-lg shadow-2xl overflow-hidden">
                            <div className="relative aspect-video bg-black">
                                <img src={latestArticle.image} alt={latestArticle.title} className="w-full h-full object-contain" />
                                <span className="absolute top-4 left-4 bg-yellow-500 text-gray-900 font-bold text-xs uppercase px-3 py-1 rounded-full">Latest News</span>
                            </div>
                            <div className="p-4 md:p-6">
                                <p className="text-sm text-yellow-400 mb-2">{latestArticle.date}</p>
                                <h3 className="text-xl lg:text-2xl font-bold mb-4 text-white">{latestArticle.title}</h3>
                                <p className="text-gray-300 mb-6 line-clamp-4">{latestArticle.description}</p>
                                <button onClick={() => handleArticleClick(latestArticle)} className="text-yellow-400 font-semibold hover:text-yellow-300">
                                    Read More <i className="fas fa-arrow-right ml-1"></i>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Older Articles Carousel Column */}
                    {olderArticles.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="text-xl lg:text-2xl font-bold text-center lg:text-left text-yellow-300">More Updates</h3>
                            <div className="relative">
                                <div className="overflow-hidden rounded-lg shadow-2xl">
                                    <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentNewsSlide * 100}%)` }}>
                                        {olderArticles.map((article, index) => (
                                            <div key={index} className="flex-shrink-0 w-full">
                                                <div className="bg-gray-800 rounded-lg overflow-hidden">
                                                    <div className="aspect-video bg-black">
                                                        <img src={article.image} alt={article.title} className="w-full h-full object-contain"/>
                                                    </div>
                                                    <div className="p-4 md:p-6">
                                                        <p className="text-sm text-yellow-400 mb-2">{article.date}</p>
                                                        <h3 className="text-xl font-bold mb-3 text-white line-clamp-2">{article.title}</h3>
                                                        <p className="text-gray-300 mb-4 line-clamp-2">{article.description}</p>
                                                        <button onClick={() => handleArticleClick(article)} className="mt-auto text-yellow-400 font-semibold hover:text-yellow-300 self-start text-sm">
                                                            Read More <i className="fas fa-arrow-right ml-1"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {olderArticles.length > 1 && (
                                    <>
                                        <button 
                                            onClick={() => setCurrentNewsSlide(p => (p - 1 + olderArticles.length) % olderArticles.length)} 
                                            className="absolute top-1/2 left-2 lg:-left-4 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full z-10 hover:bg-opacity-75"
                                            aria-label="Previous article">
                                            <i className="fas fa-chevron-left"></i>
                                        </button>
                                        <button 
                                            onClick={() => setCurrentNewsSlide(p => (p + 1) % olderArticles.length)} 
                                            className="absolute top-1/2 right-2 lg:-right-4 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full z-10 hover:bg-opacity-75"
                                            aria-label="Next article">
                                            <i className="fas fa-chevron-right"></i>
                                        </button>
                                    </>
                                )}
                            </div>
                            {olderArticles.length > 1 && (
                                <div className="flex justify-center lg:justify-start pt-2 space-x-2">
                                    {olderArticles.map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentNewsSlide(i)}
                                            className={`w-3 h-3 rounded-full transition-colors ${currentNewsSlide === i ? 'bg-yellow-500' : 'bg-gray-600 hover:bg-gray-500'}`}
                                            aria-label={`Go to article ${i + 1}`}>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>

        <section id="gallery" className="py-12 bg-gray-800">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8 text-yellow-400">{content.gallery.title}</h2>
            <div className="relative">
              <div className="overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentPage * 100 / imagesPerPage}%)` }}
                >
                  {content.gallery.images.map((image, index) => (
                    <div key={index} className="flex-shrink-0 w-full md:w-1/3 lg:w-1/5 p-2">
                      <img src={image} alt={`Gallery image ${index + 1}`} className="w-full h-64 object-cover rounded-lg shadow-lg" />
                    </div>
                  ))}
                </div>
              </div>
              {totalPages > 1 && (
                <>
                  <button onClick={() => setCurrentPage(p => (p - 1 + totalPages) % totalPages)} className="absolute top-1/2 left-0 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full z-10">
                    <i className="fas fa-chevron-left"></i>
                  </button>
                  <button onClick={() => setCurrentPage(p => (p + 1) % totalPages)} className="absolute top-1/2 right-0 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full z-10">
                    <i className="fas fa-chevron-right"></i>
                  </button>
                </>
              )}
            </div>
             {totalPages > 1 && (
              <div className="flex justify-center mt-4 space-x-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`w-3 h-3 rounded-full ${currentPage === i ? 'bg-yellow-500' : 'bg-gray-600'}`}
                  ></button>
                ))}
              </div>
            )}
          </div>
        </section>
        
        <section id="recruitment" className="py-12 bg-gray-900 text-center">
            <div className="max-w-4xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-4 text-yellow-400">{content.recruitment.title}</h2>
                <p className="text-lg text-gray-300 mb-8">{content.recruitment.text}</p>
                <a href="#contact" className="bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-full text-lg hover:bg-yellow-400 transition-transform transform hover:scale-105">
                    Contact Us
                </a>
            </div>
        </section>

      </>
    );
  };
  
  return (
    <div className="relative">
      {content?.siteStatus?.status === 'online' ? (
        <>
            <nav className="fixed top-0 left-0 right-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm shadow-md z-40">
                <div className="max-w-6xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <a href="#home" onClick={() => handleNavClick('home')} className="flex items-center space-x-2">
                        <img src="https://i.imgur.com/qqx4p2A.png" alt="Reserve Command Logo" className="h-10 w-10"/>
                        <span className="font-bold text-lg hidden sm:block">1004th Camiguin CDC</span>
                    </a>
                    <div className="hidden md:flex space-x-4">
                    {navLinks.map(link => (
                        <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={(e) => { e.preventDefault(); handleNavClick(link.id); }}
                        className={`px-3 py-2 rounded-md text-sm font-medium ${activeLink === link.id ? 'text-yellow-400' : 'text-gray-300 hover:text-white'}`}
                        >
                        {link.title}
                        </a>
                    ))}
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white focus:outline-none">
                            <i className={isMenuOpen ? "fas fa-times fa-lg" : "fas fa-bars fa-lg"}></i>
                        </button>
                    </div>
                </div>
                </div>
                {isMenuOpen && (
                    <div className="md:hidden bg-gray-800">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navLinks.map(link => (
                                <a
                                    key={link.id}
                                    href={`#${link.id}`}
                                    onClick={(e) => { e.preventDefault(); handleNavClick(link.id); }}
                                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700"
                                >
                                    {link.title}
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </nav>

            <main>
                {renderView()}
            </main>

            <footer id="contact" className="bg-gray-800 py-12 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-2xl font-bold mb-4 text-yellow-400">{content.contact.title}</h2>
                    <p className="text-gray-400 mb-8">{content.contact.text}</p>
                    <div className="text-2xl flex justify-center space-x-6">
                        <a href="#" className="text-gray-400 hover:text-yellow-400"><i className="fab fa-facebook-square"></i></a>
                        <a href="#" className="text-gray-400 hover:text-yellow-400"><i className="fas fa-envelope"></i></a>
                    </div>
                    <p className="text-gray-500 text-sm mt-8">
                        &copy; {new Date().getFullYear()} 1004th Camiguin Community Defense Center. All{' '}
                        <span
                            onClick={handleAdminTrigger}
                            onKeyPress={(e) => e.key === 'Enter' && handleAdminTrigger()}
                            className="cursor-pointer hover:text-yellow-400 focus:outline-none"
                            role="button"
                            tabIndex={0}
                            aria-label="Admin Login"
                        >
                            Rights
                        </span>
                        {' '}Reserved.
                    </p>
                </div>
            </footer>
        </>
      ) : (
        <MaintenanceScreen message={content.siteStatus.message} />
      )}
      
      {showLogin && (
        <LoginModal
          error={error}
          username={username}
          setUsername={setUsername}
          password={password}
          setPassword={setPassword}
          handleLogin={handleLogin}
          onCancel={() => setShowLogin(false)}
        />
      )}
      {showAdmin && (
        <AdminPanel
          editedContent={editedContent}
          handleContentChange={handleContentChange}
          handleAddItem={handleAddItem}
          handleRemoveItem={handleRemoveItem}
          onSave={handleSave}
          onCancel={() => setShowAdmin(false)}
          onLogout={handleLogout}
          onReset={handleResetContent}
          isSaving={isSaving}
        />
      )}
      {content?.siteStatus?.status === 'online' && <ArticleModal article={selectedArticle} onClose={handleCloseModal} />}
      <Notification notification={notification} onDismiss={() => setNotification(null)} />
    </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);
