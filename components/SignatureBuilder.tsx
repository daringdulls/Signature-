'use client'

import { useState, ChangeEvent } from 'react'
import {
    User, Briefcase, Building2,
    Mail, Phone, Globe, MapPin,
    Linkedin, Twitter, Instagram, Facebook, Youtube, MessageCircle,
    Image as ImageIcon, Palette, Copy, Code, Check, Eye
} from 'lucide-react'

export interface SignatureData {
    greeting: string
    fullName: string
    jobTitle: string
    company: string
    email: string
    phone: string
    website: string
    location: string

    // Social
    linkedin: string
    twitter: string
    instagram: string
    facebook: string
    youtube: string
    whatsapp: string

    // Images
    logoUrl: string
    bannerUrl: string

    // Style & Extras
    colors: {
        greeting: string
        name: string
        text: string
        theme: string
    }
    disclaimer: string
}

export default function SignatureBuilder() {
    const [data, setData] = useState<SignatureData>({
        greeting: 'Best Regards,',
        fullName: 'Joyce Osorio',
        jobTitle: 'Director of Sales',
        company: 'Fuvahmulah Scuba Club',
        email: 'joyce@company.com',
        phone: '+960 7532350',
        website: 'www.yourwebsite.com',
        location: '123 Business St, City, Country',

        linkedin: '',
        twitter: '',
        instagram: '',
        facebook: '',
        youtube: '',
        whatsapp: '',

        logoUrl: '',
        bannerUrl: '',

        colors: {
            greeting: '#e63946',
            name: '#00a8e8',
            text: '#1a2634',
            theme: '#00a8e8'
        },
        disclaimer: 'The content of this email is confidential and intended for the recipient specified in message only. It is strictly forbidden to share any part of this message with any third party, without a written consent of the sender.'
    })

    const handleImageUpload = (e: ChangeEvent<HTMLInputElement>, field: 'logoUrl' | 'bannerUrl') => {
        const file = e.target.files?.[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                const base64String = reader.result as string
                setData(prev => ({ ...prev, [field]: base64String }))
            }
            reader.readAsDataURL(file)
        }
    }

    return (
        <div className="flex flex-col lg:flex-row h-screen max-h-screen overflow-hidden bg-slate-950 text-slate-100">
            {/* Sidebar / Configurator */}
            <div className="w-full lg:w-[450px] bg-slate-900 border-r border-slate-800 flex flex-col h-full shadow-2xl z-10">
                <div className="p-6 border-b border-slate-800 bg-slate-900">
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">Email Signature Generator</h1>
                    <p className="text-sm text-slate-400 mt-1">Create a professional email signature in minutes</p>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-24 scrollbar-thin scrollbar-thumb-slate-700 hover:scrollbar-thumb-slate-600">
                    {/* General Info */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                            <User size={16} className="text-blue-400" />
                            Personal Information
                        </h3>
                        <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Greeting</label>
                                <div className="relative">
                                    <MessageCircle className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                    <input
                                        type="text"
                                        value={data.greeting}
                                        onChange={(e) => setData({ ...data, greeting: e.target.value })}
                                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                        placeholder="Best Regards,"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                        <input
                                            type="text"
                                            value={data.fullName}
                                            onChange={(e) => setData({ ...data, fullName: e.target.value })}
                                            className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Job Title</label>
                                    <div className="relative">
                                        <Briefcase className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                        <input
                                            type="text"
                                            value={data.jobTitle}
                                            onChange={(e) => setData({ ...data, jobTitle: e.target.value })}
                                            className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                            placeholder="Director of Sales"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Company Name</label>
                                <div className="relative">
                                    <Building2 className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                    <input
                                        type="text"
                                        value={data.company}
                                        onChange={(e) => setData({ ...data, company: e.target.value })}
                                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                        placeholder="Company Ltd."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                            <Phone size={16} className="text-cyan-400" />
                            Contact Details
                        </h3>
                        <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Phone</label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                        <input
                                            type="tel"
                                            value={data.phone}
                                            onChange={(e) => setData({ ...data, phone: e.target.value })}
                                            className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                            placeholder="+123 456 7890"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData({ ...data, email: e.target.value })}
                                            className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                            placeholder="email@example.com"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Website</label>
                                <div className="relative">
                                    <Globe className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                    <input
                                        type="text"
                                        value={data.website}
                                        onChange={(e) => setData({ ...data, website: e.target.value })}
                                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                        placeholder="www.yourwebsite.com"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Address</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                    <input
                                        type="text"
                                        value={data.location}
                                        onChange={(e) => setData({ ...data, location: e.target.value })}
                                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                        placeholder="123 Business St, City"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Social Media */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                            <Globe size={16} className="text-purple-400" />
                            Social Media Links
                        </h3>
                        <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">LinkedIn</label>
                                <div className="relative">
                                    <Linkedin className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                    <input
                                        type="text"
                                        value={data.linkedin}
                                        onChange={(e) => setData({ ...data, linkedin: e.target.value })}
                                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                        placeholder="linkedin.com/..."
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Twitter/X</label>
                                <div className="relative">
                                    <Twitter className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                    <input
                                        type="text"
                                        value={data.twitter}
                                        onChange={(e) => setData({ ...data, twitter: e.target.value })}
                                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                        placeholder="twitter.com/..."
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Instagram</label>
                                <div className="relative">
                                    <Instagram className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                    <input
                                        type="text"
                                        value={data.instagram}
                                        onChange={(e) => setData({ ...data, instagram: e.target.value })}
                                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                        placeholder="instagram.com/..."
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Facebook</label>
                                <div className="relative">
                                    <Facebook className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                    <input
                                        type="text"
                                        value={data.facebook}
                                        onChange={(e) => setData({ ...data, facebook: e.target.value })}
                                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                        placeholder="facebook.com/..."
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Youtube</label>
                                <div className="relative">
                                    <Youtube className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                    <input
                                        type="text"
                                        value={data.youtube}
                                        onChange={(e) => setData({ ...data, youtube: e.target.value })}
                                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                        placeholder="youtube.com/..."
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Whatsapp</label>
                                <div className="relative">
                                    <MessageCircle className="absolute left-3 top-2.5 text-slate-500" size={14} />
                                    <input
                                        type="text"
                                        value={data.whatsapp}
                                        onChange={(e) => setData({ ...data, whatsapp: e.target.value })}
                                        className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all"
                                        placeholder="+123..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Images */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                            <ImageIcon size={16} className="text-pink-400" />
                            Images
                        </h3>
                        <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Company Logo</label>
                                <div className="border-2 border-dashed border-slate-700 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:border-blue-500 transition-colors cursor-pointer relative group">
                                    <input
                                        id="logo-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleImageUpload(e, 'logoUrl')}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    {data.logoUrl ? (
                                        <div className="relative z-10">
                                            <img src={data.logoUrl} alt="Logo" className="h-12 w-auto object-contain mx-auto" />
                                            <p className="text-[10px] text-slate-500 mt-2">Click to replace</p>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="p-2 bg-slate-800 rounded-full mb-2 group-hover:bg-slate-700 transition-colors">
                                                <ImageIcon size={20} className="text-slate-400" />
                                            </div>
                                            <span className="text-xs text-slate-500">Click to upload</span>
                                            <span className="text-[10px] text-slate-600 mt-1">Rec: 150-300px width (PNG)</span>
                                        </>
                                    )}
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Banner Image</label>
                                <div className="border-2 border-dashed border-slate-700 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:border-blue-500 transition-colors cursor-pointer relative group">
                                    <input
                                        id="banner-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleImageUpload(e, 'bannerUrl')}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    {data.bannerUrl ? (
                                        <div className="w-full relative z-10">
                                            <div className="h-12 w-full bg-cover bg-center rounded" style={{ backgroundImage: `url(${data.bannerUrl})` }}></div>
                                            <p className="text-[10px] text-slate-500 mt-2">Click to replace</p>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="p-2 bg-slate-800 rounded-full mb-2 group-hover:bg-slate-700 transition-colors">
                                                <ImageIcon size={20} className="text-slate-400" />
                                            </div>
                                            <span className="text-xs text-slate-500">Click to upload</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Colors & Extras */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                            <Palette size={16} className="text-orange-400" />
                            Colors & Extras
                        </h3>
                        <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 space-y-4">
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Greeting Color</label>
                                    <div className="flex gap-2 items-center">
                                        <div className="w-8 h-8 rounded border border-slate-600 overflow-hidden relative">
                                            <input
                                                type="color"
                                                value={data.colors.greeting}
                                                onChange={(e) => setData({ ...data, colors: { ...data.colors, greeting: e.target.value } })}
                                                className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] cursor-pointer p-0 border-0"
                                            />
                                        </div>
                                        <span className="text-xs text-slate-300 font-mono">{data.colors.greeting}</span>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Name Color</label>
                                    <div className="flex gap-2 items-center">
                                        <div className="w-8 h-8 rounded border border-slate-600 overflow-hidden relative">
                                            <input
                                                type="color"
                                                value={data.colors.name}
                                                onChange={(e) => setData({ ...data, colors: { ...data.colors, name: e.target.value } })}
                                                className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] cursor-pointer p-0 border-0"
                                            />
                                        </div>
                                        <span className="text-xs text-slate-300 font-mono">{data.colors.name}</span>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Text Color</label>
                                    <div className="flex gap-2 items-center">
                                        <div className="w-8 h-8 rounded border border-slate-600 overflow-hidden relative">
                                            <input
                                                type="color"
                                                value={data.colors.text}
                                                onChange={(e) => setData({ ...data, colors: { ...data.colors, text: e.target.value } })}
                                                className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] cursor-pointer p-0 border-0"
                                            />
                                        </div>
                                        <span className="text-xs text-slate-300 font-mono">{data.colors.text}</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Disclaimer Text</label>
                                <textarea
                                    value={data.disclaimer}
                                    onChange={(e) => setData({ ...data, disclaimer: e.target.value })}
                                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-200 placeholder-slate-600 transition-all min-h-[80px]"
                                    placeholder="The content of this email is confidential..."
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Preview Area */}
            <div className="flex-1 bg-slate-950 p-8 flex flex-col items-center justify-center overflow-y-auto">
                <div className="max-w-3xl w-full">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                            <Eye size={14} />
                            Live Preview
                        </h2>
                        <div className="flex gap-2">
                            <button
                                onClick={async () => {
                                    const element = document.getElementById('signature-preview');
                                    if (element) {
                                        try {
                                            // 1. Copy as Rich Text (best for Outlook)
                                            const range = document.createRange();
                                            const selection = window.getSelection();
                                            range.selectNodeContents(element);

                                            if (selection) {
                                                selection.removeAllRanges();
                                                selection.addRange(range);
                                                document.execCommand('copy');
                                                selection.removeAllRanges();
                                            }

                                            // 2. Also try Clipboard API for modern browsers
                                            const html = element.innerHTML;
                                            const blobHtml = new Blob([html], { type: 'text/html' });
                                            const blobText = new Blob([element.innerText], { type: 'text/plain' });

                                            // Use try-catch for Clipboard API as it might fail in some contexts
                                            try {
                                                await navigator.clipboard.write([
                                                    new ClipboardItem({
                                                        'text/html': blobHtml,
                                                        'text/plain': blobText,
                                                    }),
                                                ]);
                                            } catch (err) {
                                                console.warn('Clipboard API failed, fallback used', err);
                                            }

                                            alert('Signature copied! Paste directly into Outlook/Gmail.');
                                        } catch (e) {
                                            alert('Failed to copy. Please select the signature and copy manually (Ctrl+C).');
                                        }
                                    }
                                }}
                                className="text-xs bg-cyan-600 hover:bg-cyan-700 text-white font-medium py-2 px-4 rounded shadow-sm transition-colors flex items-center gap-2"
                            >
                                <Copy size={14} />
                                Copy for Outlook
                            </button>
                            <button
                                onClick={() => {
                                    const element = document.getElementById('signature-preview');
                                    if (element) {
                                        const html = element.innerHTML;
                                        navigator.clipboard.writeText(html);
                                        alert('HTML Code copied!');
                                    }
                                }}
                                className="text-xs bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 font-medium py-2 px-4 rounded shadow-sm transition-colors flex items-center gap-2"
                            >
                                <Code size={14} />
                                Copy HTML
                            </button>
                        </div>
                    </div>

                    {/* The Signature Card */}
                    <div className="bg-white rounded-xl shadow-2xl border border-slate-800 p-12 min-h-[300px] flex items-center justify-center overflow-x-auto">
                        <div id="signature-preview">
                            <table cellPadding="0" cellSpacing="0" style={{ fontFamily: 'Arial, sans-serif', fontSize: '14px', lineHeight: '1.4', color: data.colors.text, maxWidth: '600px' }}>
                                <tbody>
                                    <tr>
                                        <td>
                                            {/* Greeting */}
                                            {data.greeting && (
                                                <p style={{ margin: '0 0 16px 0', color: data.colors.greeting, fontSize: '14px' }}>{data.greeting}</p>
                                            )}

                                            {/* Main Sig Table */}
                                            <table cellPadding="0" cellSpacing="0" style={{ width: '100%' }}>
                                                <tbody>
                                                    <tr>
                                                        {data.logoUrl && (
                                                            <td style={{ paddingRight: '24px', verticalAlign: 'top' }}>
                                                                <img
                                                                    src={data.logoUrl}
                                                                    alt="Company Logo"
                                                                    style={{
                                                                        width: '100px',
                                                                        height: 'auto',
                                                                        display: 'block',
                                                                        borderRadius: '4px'
                                                                    }}
                                                                />
                                                            </td>
                                                        )}
                                                        <td style={{ verticalAlign: 'top', borderLeft: `3px solid ${data.colors.theme}`, paddingLeft: '24px' }}>
                                                            <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', color: data.colors.text, lineHeight: '1.2' }}>{data.fullName}</h3>
                                                            <p style={{ margin: '4px 0', fontSize: '14px', color: data.colors.name, fontWeight: 'bold', textTransform: 'uppercase' }}>{data.jobTitle}</p>
                                                            <p style={{ margin: 0, fontSize: '14px', color: '#64748b' }}>{data.company}</p>

                                                            <div style={{ margin: '16px 0' }}>
                                                                <table cellPadding="0" cellSpacing="0">
                                                                    <tbody>
                                                                        {data.phone && (
                                                                            <tr>
                                                                                <td style={{ paddingBottom: '4px' }}>
                                                                                    <span style={{ color: data.colors.text, textDecoration: 'none', fontSize: '13px', display: 'block', fontWeight: 500 }}>
                                                                                        Tel: {data.phone}
                                                                                    </span>
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                        {data.email && (
                                                                            <tr>
                                                                                <td style={{ paddingBottom: '4px' }}>
                                                                                    <a href={`mailto:${data.email}`} style={{ color: data.colors.text, textDecoration: 'none', fontSize: '13px', display: 'block', fontWeight: 500 }}>
                                                                                        Email: {data.email}
                                                                                    </a>
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                        {data.website && (
                                                                            <tr>
                                                                                <td style={{ paddingBottom: '4px' }}>
                                                                                    <a href={`https://${data.website}`} style={{ color: data.colors.text, textDecoration: 'none', fontSize: '13px', display: 'block', fontWeight: 500 }}>
                                                                                        Web: {data.website}
                                                                                    </a>
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                        {data.location && (
                                                                            <tr>
                                                                                <td>
                                                                                    <span style={{ color: '#64748b', fontSize: '13px', display: 'block' }}>{data.location}</span>
                                                                                </td>
                                                                            </tr>
                                                                        )}
                                                                    </tbody>
                                                                </table>
                                                            </div>

                                                            {/* Socials */}
                                                            {(data.linkedin || data.twitter || data.instagram || data.facebook || data.youtube || data.whatsapp) && (
                                                                <table cellPadding="0" cellSpacing="0" style={{ marginTop: '12px' }}>
                                                                    <tbody>
                                                                        <tr>
                                                                            {[
                                                                                { url: data.linkedin, label: 'LinkedIn', icon: 'https://cdn-icons-png.flaticon.com/512/174/174857.png' },
                                                                                { url: data.twitter, label: 'Twitter', icon: 'https://cdn-icons-png.flaticon.com/512/733/733579.png' },
                                                                                { url: data.instagram, label: 'Instagram', icon: 'https://cdn-icons-png.flaticon.com/512/174/174855.png' },
                                                                                { url: data.facebook, label: 'Facebook', icon: 'https://cdn-icons-png.flaticon.com/512/733/733547.png' },
                                                                                { url: data.youtube, label: 'Youtube', icon: 'https://cdn-icons-png.flaticon.com/512/1384/1384060.png' },
                                                                                { url: data.whatsapp, label: 'Whatsapp', icon: 'https://cdn-icons-png.flaticon.com/512/733/733585.png' },
                                                                            ].map((social) => social.url ? (
                                                                                <td key={social.label} style={{ paddingRight: '8px' }}>
                                                                                    <a href={social.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', textDecoration: 'none' }}>
                                                                                        <img
                                                                                            src={social.icon}
                                                                                            alt={social.label}
                                                                                            width="24"
                                                                                            height="24"
                                                                                            style={{
                                                                                                display: 'block',
                                                                                                width: '24px',
                                                                                                height: '24px',
                                                                                                borderRadius: '4px'
                                                                                            }}
                                                                                        />
                                                                                    </a>
                                                                                </td>
                                                                            ) : null)}
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            )}
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>

                                            {/* Banner */}
                                            {data.bannerUrl && (
                                                <div style={{ marginTop: '24px' }}>
                                                    <img
                                                        src={data.bannerUrl}
                                                        alt="Banner"
                                                        style={{
                                                            maxWidth: '100%',
                                                            height: 'auto',
                                                            display: 'block',
                                                            borderRadius: '4px'
                                                        }}
                                                    />
                                                </div>
                                            )}

                                            {/* Disclaimer */}
                                            {data.disclaimer && (
                                                <p style={{ marginTop: '24px', fontSize: '10px', color: '#94a3b8', lineHeight: '1.5', fontStyle: 'italic', borderTop: '1px solid #e2e8f0', paddingTop: '12px' }}>
                                                    {data.disclaimer}
                                                </p>
                                            )}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
