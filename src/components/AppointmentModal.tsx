import { useState, useEffect } from 'react';
import { X, User, Calendar, CalendarCheck, Send, Phone } from 'lucide-react';
import { WHATSAPP_NUMBER, APPOINTMENT_MESSAGE } from '../constants';
import { useI18n } from '../i18n';

interface AppointmentModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function AppointmentModal({ isOpen, onClose }: AppointmentModalProps) {
    const { t } = useI18n();
    const [patientName, setPatientName] = useState('');
    const [appointmentDate, setAppointmentDate] = useState('');
    const [timeSlot, setTimeSlot] = useState<'morning' | 'afternoon'>('morning');

    // Lock scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleWhatsApp = (e: React.FormEvent) => {
        e.preventDefault();
        const slotLabel = timeSlot === 'morning' ? t.appointment.morning : t.appointment.afternoon;
        const details = patientName.trim()
            ? `\n${t.appointment.whatsappName}: ${patientName.trim()}\n${t.appointment.whatsappDate}: ${appointmentDate || t.appointment.whatsappUnspecified}\n${t.appointment.whatsappSlot}: ${slotLabel}`
            : '';
        const message = `${APPOINTMENT_MESSAGE}${details}`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* Modal Card */}
            <div className="relative w-full max-w-md bg-white rounded-[2rem] border border-white shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-300">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 bg-white/10 backdrop-blur-md rounded-full text-white/50 hover:text-white hover:bg-white/20 transition-all z-20 border border-white/10"
                >
                    <X size={20} />
                </button>

                <div className="p-6 sm:p-8 space-y-6">
                    {/* Redesigned Welcome Header */}
                    <div className="relative -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 p-6 sm:p-8 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-clinic-teal-900"></div>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-clinic-teal-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                        <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                            <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-2xl group-hover:scale-105 transition-transform">
                                <CalendarCheck size={28} className="text-clinic-teal-400" />
                            </div>
                            <div className="space-y-0.5">
                                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase">
                                    {t.appointment.welcome} <span className="text-clinic-teal-400">{t.appointment.atCabinet}</span>
                                </h3>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">
                                    {t.appointment.location}
                                </p>
                            </div>
                            <div className="pt-1">
                                <div className="px-4 py-1.5 bg-clinic-teal-500/20 border border-clinic-teal-500/30 rounded-full">
                                    <p className="text-[10px] font-black text-clinic-teal-400 uppercase tracking-widest">
                                        {t.appointment.express}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <p className="text-slate-500 font-bold italic text-sm text-center px-4 leading-relaxed">
                            {t.appointment.intro}
                        </p>
                    </div>

                    <form onSubmit={handleWhatsApp} className="space-y-6">
                        <div className="space-y-4">
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <User size={18} className="text-slate-400 group-focus-within:text-clinic-teal-500 transition-colors" />
                                </div>
                                <input
                                    type="text"
                                    placeholder={t.appointment.namePlaceholder}
                                    value={patientName}
                                    onChange={(e) => setPatientName(e.target.value)}
                                    className="block w-full pl-12 pr-4 py-5 bg-slate-50/50 border border-slate-100 rounded-2xl text-base font-bold text-gray-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-clinic-teal-500/20 focus:border-clinic-teal-500 transition-all font-outfit"
                                    required
                                />
                            </div>

                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Calendar size={18} className="text-slate-400 group-focus-within:text-clinic-teal-500 transition-colors" />
                                </div>
                                <input
                                    type="date"
                                    value={appointmentDate}
                                    onChange={(e) => setAppointmentDate(e.target.value)}
                                    className="block w-full pl-12 pr-4 py-5 bg-slate-50/50 border border-slate-100 rounded-2xl text-base font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-clinic-teal-500/20 focus:border-clinic-teal-500 transition-all font-outfit"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {(['morning', 'afternoon'] as const).map((slot) => (
                                <button
                                    key={slot}
                                    type="button"
                                    onClick={() => setTimeSlot(slot)}
                                    className={`py-4 px-6 rounded-2xl text-xs font-black uppercase tracking-wider transition-all border ${timeSlot === slot
                                        ? 'bg-clinic-teal-500 text-white border-clinic-teal-500 shadow-lg shadow-clinic-teal-500/20'
                                        : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'
                                        }`}
                                >
                                    {slot === 'morning' ? t.appointment.morning : t.appointment.afternoon}
                                </button>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                type="submit"
                                className="flex-[2] group px-8 py-5 bg-gray-900 text-white font-black rounded-2xl shadow-xl hover:bg-black transition-all flex items-center justify-center text-sm gap-4 uppercase tracking-widest"
                            >
                                {t.appointment.send}
                                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>

                            <a
                                href="tel:0537707274"
                                className="flex-1 px-6 py-5 bg-white text-clinic-teal-700 border-2 border-clinic-teal-100 font-black rounded-2xl hover:bg-clinic-teal-50 transition-all shadow-md flex items-center justify-center gap-2"
                                title={t.appointment.callTitle}
                            >
                                <Phone size={20} />
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
