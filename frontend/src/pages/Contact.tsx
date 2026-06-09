import React from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

const Contact = () => {
    return (
        <div className="pt-28 pb-20 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <header className="mb-20 text-center md:text-left">
                    <h1 className="text-6xl font-black text-gray-900 tracking-tighter mb-4">Get in <span className="text-blue-600 underline underline-offset-8">Touch</span></h1>
                    <p className="text-xl text-gray-500 max-w-2xl font-medium tracking-tight">Have questions? We're here to help. Reach out to our 24/7 medical support center for any inquiries.</p>
                </header>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Contact Sidebar */}
                    <div className="lg:col-span-1 space-y-8">
                         {[
                             { icon: Phone, title: 'Emergency Contact', detail: '+1 234 567 890', sub: 'Available 24/7' },
                             { icon: Mail, title: 'Email Support', detail: 'care@smartmedicare.com', sub: 'Response within 2 hours' },
                             { icon: MapPin, title: 'Our Location', detail: '123 Medical Plaza, Health City', sub: 'Open for walk-ins' },
                         ].map((item, i) => (
                             <div key={i} className="p-8 bg-gray-50 rounded-[3rem] border border-gray-100 flex items-start gap-6 group hover:bg-white hover:shadow-2xl transition-all">
                                 <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-blue-600 shadow-sm border border-gray-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                     <item.icon size={28} />
                                 </div>
                                 <div className="pt-1">
                                     <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{item.title}</p>
                                     <p className="text-xl font-bold text-gray-900 mb-1 leading-tight">{item.detail}</p>
                                     <p className="text-xs font-medium text-blue-600">{item.sub}</p>
                                 </div>
                             </div>
                         ))}

                         <div className="bg-gray-900 p-10 rounded-[3.5rem] text-white overflow-hidden relative">
                             <div className="relative z-10">
                                <h4 className="text-xl font-bold mb-4">Working Hours</h4>
                                <div className="space-y-4">
                                     {['Mon - Fri', 'Saturday', 'Sunday'].map((day, i) => (
                                         <div key={day} className="flex justify-between items-center text-sm font-medium border-b border-white/10 pb-3 last:border-0">
                                             <span className="text-gray-400">{day}</span>
                                             <span>{i === 2 ? 'Emergency Only' : '09:00 - 18:00'}</span>
                                         </div>
                                     ))}
                                </div>
                             </div>
                             <Clock className="absolute -right-8 -bottom-8 w-40 h-40 text-blue-600 opacity-20" />
                         </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-12 rounded-[4rem] shadow-2xl shadow-blue-50 border border-gray-100">
                             <h2 className="text-3xl font-bold text-gray-900 mb-10 flex items-center gap-3">
                                <MessageSquare className="text-blue-600" /> Send a Message
                             </h2>
                             <form className="grid md:grid-cols-2 gap-8">
                                 <div className="space-y-3">
                                     <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-4">Your Name</label>
                                     <input type="text" placeholder="John Doe" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none font-medium" />
                                 </div>
                                 <div className="space-y-3">
                                     <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-4">Your Email</label>
                                     <input type="email" placeholder="john@example.com" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none font-medium" />
                                 </div>
                                 <div className="md:col-span-2 space-y-3">
                                     <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-4">Subject</label>
                                     <select className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none font-medium appearance-none">
                                         <option>General Inquiry</option>
                                         <option>Appointment Slot Question</option>
                                         <option>Technical Support</option>
                                         <option>Feedback</option>
                                     </select>
                                 </div>
                                 <div className="md:col-span-2 space-y-3">
                                     <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-4">Message</label>
                                     <textarea rows={5} placeholder="How can we help you?" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-blue-500 outline-none font-medium resize-none"></textarea>
                                 </div>
                                 <div className="md:col-span-2 pt-4">
                                     <button className="w-full md:w-auto px-12 py-5 bg-blue-600 text-white font-bold rounded-[2rem] hover:bg-blue-700 shadow-2xl shadow-blue-200 flex items-center justify-center gap-3 transition-all">
                                         Send Message <Send size={20} />
                                     </button>
                                 </div>
                             </form>
                        </div>
                        
                        {/* Mock Map Placeholder */}
                         <div className="mt-12 h-96 bg-gray-100 rounded-[4rem] overflow-hidden border border-gray-100 relative group cursor-crosshair">
                             <img src="https://images.unsplash.com/photo-1524613032530-449a5d94c285?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-1000" alt="Map Location" />
                             <div className="absolute inset-0 bg-blue-600/5 group-hover:bg-transparent transition-all pointer-events-none" />
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                 <div className="bg-white p-4 rounded-3xl shadow-2xl flex items-center gap-3">
                                     <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white"><MapPin size={24} /></div>
                                     <div>
                                         <p className="font-bold text-gray-900">SmartMediCare Central</p>
                                         <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Medical Plaza 12, Level 4</p>
                                     </div>
                                 </div>
                             </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
