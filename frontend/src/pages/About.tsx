import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Award, ShieldCheck, Users, Activity, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="pt-28 pb-20 bg-white min-h-screen">
            {/* Mission Section */}
            <section className="px-4 py-20 relative overflow-hidden">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="relative z-10"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-bold mb-6 text-sm uppercase tracking-widest">
                            <Activity size={16} /> Our Story
                        </div>
                        <h1 className="text-6xl font-black text-gray-900 leading-[1.05] mb-8 tracking-tighter">
                            Providing the <span className="text-blue-600 underline underline-offset-8">Best Care</span> for your Family
                        </h1>
                        <p className="text-xl text-gray-500 leading-relaxed mb-12 italic border-l-4 border-blue-600 pl-6">
                            "SmartMediCare has been at the forefront of medical excellence for over 15 years, integrating advanced technology with human empathy."
                        </p>
                        
                        <div className="grid grid-cols-2 gap-8 mb-12">
                            <div className="space-y-4">
                                <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-blue-600"><Target size={24} /></div>
                                <h3 className="text-xl font-bold text-gray-900">Our Mission</h3>
                                <p className="text-sm text-gray-400 font-medium">To deliver accessible, high-quality healthcare using innovative and personalized medical solutions.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-blue-600"><Eye size={24} /></div>
                                <h3 className="text-xl font-bold text-gray-900">Our Vision</h3>
                                <p className="text-sm text-gray-400 font-medium">To become the world leader in digital health transformation and patient-centric care systems.</p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="relative">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="rounded-[4rem] overflow-hidden shadow-2xl relative z-10"
                        >
                            <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop" alt="Hospital Building" />
                        </motion.div>
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-600 rounded-[3rem] -z-0 opacity-10 animate-pulse" />
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-32 px-4 bg-gray-50 rounded-[5rem]">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="inline-flex px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">Why SmartMediCare</div>
                    <h2 className="text-5xl font-black text-gray-900 mb-20 tracking-tighter">Setting the <span className="text-blue-600">Standard</span> in Modern Healthcare</h2>
                    
                    <div className="grid md:grid-cols-3 gap-12 text-left">
                        {[
                            { icon: ShieldCheck, title: 'Certified Experts', desc: 'All our doctors are board-certified with years of clinical research experience.' },
                            { icon: Users, title: 'Patient Centric', desc: 'We design treatment plans specifically around your individual biological and lifestyle needs.' },
                            { icon: Award, title: 'Award Winning', desc: 'Consistently ranked among the top 10 medical centers for surgical and diagnostic excellence.' }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-gray-100 hover:shadow-2xl transition-all group">
                                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <item.icon size={32} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                                <p className="text-gray-500 leading-relaxed mb-8">{item.desc}</p>
                                <div className="w-12 h-1.5 bg-blue-600 rounded-full opacity-30" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-4 py-32">
                <div className="max-w-5xl mx-auto bg-gray-900 rounded-[4rem] p-20 text-center relative overflow-hidden">
                    <Activity className="absolute -right-20 -bottom-20 w-80 h-80 text-blue-600 opacity-10" />
                    <Sparkles className="absolute top-10 right-10 text-blue-400 opacity-20" />
                    
                    <div className="relative z-10">
                        <h2 className="text-5xl font-bold text-white mb-8 tracking-tighter">Ready to experience the future of healthcare?</h2>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link to="/appointment" className="px-10 py-5 bg-white text-gray-900 font-bold rounded-[2rem] hover:bg-blue-600 hover:text-white transition-all flex items-center gap-3">
                                Get Started Now <ArrowRight size={20} />
                            </Link>
                            <Link to="/contact" className="px-10 py-5 border border-white/20 text-white font-bold rounded-[2rem] hover:bg-white/10 transition-all">
                                Contact Sales
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
