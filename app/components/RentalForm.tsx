'use client';

import { useState, useRef, useEffect } from 'react';
import Select from './ui/Select';
import DatePicker from './ui/DatePicker';

interface FilePreview {
    id: number;
    url: string;
    type: string;
}

interface RentalFormState {
    furnitureSetup: string; // furnished / semi / unfurnished
    furnitureQuality: string; // basic / premium
    electricity: string; // included / separate
    bath: string;
    location: string;
    nearbyLocations: string[];
    contactNumber: string;
    alternateContact: string;
    rent: string;
    whatsappAvailable: boolean;
    roomFor: string;
    personsAllowed: string;
    twoWheelerParking: string;
    fourWheelerParking: string;
    availableFrom: string;
    securityDeposit: string;
    description: string;
}

const INPUT_STYLES = 'w-full p-3 border border-gray-300 rounded-lg placeholder-[#94A3B8] focus:placeholder-black focus:text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 text-[#94A3B8] [&:not(:placeholder-shown)]:text-black [&>option]:text-black [&>option:first-child]:text-[#94A3B8]';

const LABEL_STYLES = {
    fontFamily: 'Quicksand, sans-serif',
    fontWeight: 700,
    fontSize: '14px',
    lineHeight: '130%',
    letterSpacing: '0.02em',
};

const DEFAULT_LOCATIONS = ['School', 'Monthly', 'Hospital', 'Restaurants', 'Cafe', 'Bakery'];
const PRIMARY_BUTTON_BG = 'rgba(23, 0, 133, 1)';
const PARKING_OPTIONS = Array.from({ length: 11 }, (_, i) => 10 + i).map((n) => ({ value: String(n), label: String(n) }));

// Select option sets for clearer separation of concerns
const FURNITURE_SETUP_OPTIONS = [
    { value: 'furnished', label: 'Furnished' },
    { value: 'semifurnished', label: 'Semi Furnished' },
    { value: 'unfurnished', label: 'Unfurnished' },
];
const FURNITURE_QUALITY_OPTIONS = [
    { value: 'basic', label: 'Basic' },
    { value: 'premium', label: 'Premium' },
];
const ELECTRICITY_OPTIONS = [
    { value: 'included', label: 'Included' },
    { value: 'separate', label: 'Separate' },
];
const BATH_OPTIONS = [
    { value: '1', label: '1' },
    { value: '1.5', label: '1.5' },
    { value: '2', label: '2' },
];
const ROOM_FOR_OPTIONS = [
    { value: 'family', label: 'Family' },
    { value: 'bachelor', label: 'Bachelor' },
];
const PERSONS_ALLOWED_OPTIONS = [
    { value: '1', label: '1' },
    { value: '2', label: '2' },
    { value: '3', label: '3+' },
];

export default function RentalForm() {
    const [form, setForm] = useState<RentalFormState>({
        furnitureSetup: '',
        furnitureQuality: '',
        electricity: '',
        bath: '',
        location: '',
        nearbyLocations: DEFAULT_LOCATIONS,
        contactNumber: '',
        alternateContact: '',
        rent: '',
        whatsappAvailable: false,
        roomFor: '',
        personsAllowed: '',
        twoWheelerParking: '',
        fourWheelerParking: '',
        availableFrom: '',
        securityDeposit: '',
        description: '',
    });

    const [newLocation, setNewLocation] = useState('');
    const [showLocationInput, setShowLocationInput] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [previews, setPreviews] = useState<FilePreview[]>([]);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const nextPreviewId = useRef(1);

    // Clean up object URLs on unmount or previews change
    useEffect(() => {
        return () => {
            previews.forEach(p => URL.revokeObjectURL(p.url));
        };
    }, [previews]);

    const setField = <K extends keyof RentalFormState>(key: K, value: RentalFormState[K]) => {
        setForm(prev => ({ ...prev, [key]: value }));
    };

    const handleAddLocation = () => {
        const trimmedLocation = newLocation.trim();
        if (!trimmedLocation) return;

        setForm(prev => ({
            ...prev,
            nearbyLocations: [...prev.nearbyLocations, trimmedLocation],
        }));
        setNewLocation('');
        setShowLocationInput(false);
    };

    const handleToggleLocation = (location: string) => {
        setForm(prev => {
            const isSelected = prev.nearbyLocations.includes(location);
            return {
                ...prev,
                nearbyLocations: isSelected
                    ? prev.nearbyLocations.filter(loc => loc !== location)
                    : [...prev.nearbyLocations, location],
            };
        });
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        const newPreviews = files.map(file => ({
            id: nextPreviewId.current++,
            url: URL.createObjectURL(file),
            type: file.type,
        }));

        setPreviews(prev => [...prev, ...newPreviews]);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleRemovePreview = (id: number) => {
        const preview = previews.find(p => p.id === id);
        if (preview) {
            URL.revokeObjectURL(preview.url);
        }

    setPreviews(prev => prev.filter(p => p.id !== id));
    };

    const validateForm = () => {
        const validationErrors: Record<string, string> = {};

        if (!form.location.trim()) {
            validationErrors.location = 'Location is required';
        }
        if (!form.contactNumber.trim()) {
            validationErrors.contactNumber = 'Contact is required';
        }

        setErrors(validationErrors);
        return Object.keys(validationErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) return;

        console.log('Form submitted:', form);
        alert('Form submitted successfully! Check console for details.');
    };

    return (
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            <div className="text-center mb-4 sm:mb-6">
                <h1 className="rental-heading mb-1 text-black text-xl sm:text-2xl">Flat/Room</h1>
                <p className="text-gray-500 text-xs sm:text-sm">Add your details to get started with My Rental</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    <div>
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Furniture</label>
                        <Select
                            value={form.furnitureSetup}
                            onChange={(v: string) => setField('furnitureSetup', v)}
                            placeholder="Placeholder"
                            options={FURNITURE_SETUP_OPTIONS}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Furniture</label>
                        <Select
                            value={form.furnitureQuality}
                            onChange={(v: string) => setField('furnitureQuality', v)}
                            placeholder="Placeholder"
                            options={FURNITURE_QUALITY_OPTIONS}
                        />
                    </div>

                    <div className="sm:col-span-2 lg:col-span-1">
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Electricity</label>
                        <Select
                            value={form.electricity}
                            onChange={(v: string) => setField('electricity', v)}
                            placeholder="Placeholder"
                            options={ELECTRICITY_OPTIONS}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    <div>
                        <label className="block text-sm font-semibold mb-2 text-black" style={LABEL_STYLES}>Bath</label>
                        <Select
                            value={form.bath}
                            onChange={(v: string) => setField('bath', v)}
                            placeholder="Placeholder"
                            options={BATH_OPTIONS}
                        />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-1">
                        <label className="block text-sm font-semibold mb-2 text-black" style={LABEL_STYLES}>Location</label>
                        <input
                            type="text"
                            placeholder="Placeholder"
                            className={INPUT_STYLES}
                            value={form.location}
                            onChange={(e) => setField('location', e.target.value)}
                        />
                        {errors.location && (
                            <p className="text-sm text-red-500 mt-1">{errors.location}</p>
                        )}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700" style={LABEL_STYLES}>Near By Locations</label>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <button
                            type="button"
                            onClick={() => setShowLocationInput(prev => !prev)}
                            className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-900 text-white rounded-full flex items-center justify-center hover:bg-indigo-800 transition shadow-md text-sm sm:text-base"
                            aria-label="add"
                        >
                            +
                        </button>

                        <div className="flex flex-wrap gap-2">
                            {form.nearbyLocations.map((location, index) => {
                                const isActive = location === 'Monthly';
                                return (
                                    <button
                                        key={`${location}-${index}`}
                                        type="button"
                                        onClick={() => handleToggleLocation(location)}
                                        className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm transition ${
                                            isActive 
                                                ? 'bg-indigo-900 text-white' 
                                                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                                        }`}
                                    >
                                        {location}
                                    </button>
                                );
                            })}
                        </div>

                        {showLocationInput && (
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <input
                                    type="text"
                                    className="px-3 py-2 border border-gray-200 rounded-lg"
                                    placeholder="Add location"
                                    value={newLocation}
                                    onChange={(e) => setNewLocation(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            handleAddLocation();
                                        }
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={handleAddLocation}
                                    className="px-4 py-2 text-white rounded-md hover:opacity-90"
                                    style={{ background: PRIMARY_BUTTON_BG }}
                                >
                                    Add
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Contact number</label>
                        <input
                            type="tel"
                            placeholder="+91 63112 52016"
                            className={INPUT_STYLES}
                            value={form.contactNumber}
                            onChange={(e) => setField('contactNumber', e.target.value)}
                        />
                        {errors.contactNumber && (
                            <p className="text-sm text-red-500 mt-1">{errors.contactNumber}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Alternative contact number</label>
                        <input
                            type="tel"
                            placeholder="+91 63112 52016"
                            className={INPUT_STYLES}
                            value={form.alternateContact}
                            onChange={(e) => setField('alternateContact', e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Rent</label>
                        <input
                            type="text"
                            placeholder="Placeholder"
                            className={INPUT_STYLES}
                            value={form.rent}
                            onChange={(e) => setField('rent', e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <input
                        id="whatsapp"
                        type="checkbox"
                        checked={form.whatsappAvailable}
                        onChange={(e) => setField('whatsappAvailable', e.target.checked)}
                        className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                    />
                    <label htmlFor="whatsapp" className="text-sm text-gray-700" style={LABEL_STYLES}>
                        Available on Whatsapp
                    </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Room For</label>
                        <Select
                            value={form.roomFor}
                            onChange={(v: string) => setField('roomFor', v)}
                            placeholder="Family"
                            options={ROOM_FOR_OPTIONS}
                        />
                    </div>

                    <div className="sm:col-span-1">
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Person Allow</label>
                        <Select
                            value={form.personsAllowed}
                            onChange={(v: string) => setField('personsAllowed', v)}
                            placeholder="Family"
                            options={PERSONS_ALLOWED_OPTIONS}
                        />
                    </div>

                    <div className="sm:col-span-2 lg:col-span-1">
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Parking</label>
                        <div className="flex gap-2 sm:gap-4">
                            <div className="flex-1">
                                <Select
                                    value={form.twoWheelerParking}
                                    onChange={(v: string) => setField('twoWheelerParking', v)}
                                    placeholder="Two Wheels"
                                    hint="10-20"
                                    buttonClassName="h-[48px]"
                                    options={PARKING_OPTIONS}
                                />
                            </div>
                            <div className="flex-1">
                                <Select
                                    value={form.fourWheelerParking}
                                    onChange={(v: string) => setField('fourWheelerParking', v)}
                                    placeholder="Four Wheels"
                                    hint="10-20"
                                    buttonClassName="h-[48px]"
                                    options={PARKING_OPTIONS}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    <div>
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Available From</label>
                        <DatePicker
                            value={form.availableFrom}
                            onChange={(val) => setField('availableFrom', val)}
                            placeholder="Select date"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Security Deposit</label>
                        <input
                            type="text"
                            placeholder="1+1"
                            className={INPUT_STYLES}
                            value={form.securityDeposit}
                            onChange={(e) => setField('securityDeposit', e.target.value)}
                        />
                    </div>

                    <div className="sm:col-span-2 lg:col-span-1">
                        <label className="block text-sm font-medium mb-2 text-black" style={LABEL_STYLES}>Description</label>
                        <input
                            type="text"
                            placeholder="write description..............."
                            className={INPUT_STYLES}
                            value={form.description}
                            onChange={(e) => setField('description', e.target.value)}
                        />
                    </div>
                </div>

                <div className="col-span-1 sm:col-span-3">
                    <label className="block text-sm font-medium text-gray-700 mb-2" style={LABEL_STYLES}>Upload Image/Video</label>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*,video/*"
                        multiple
                        className="hidden"
                        onChange={handleFileSelect}
                    />

                    <div
                        role="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full border-2 border-dashed border-gray-200 rounded-lg h-36 sm:h-48 flex items-center justify-center text-gray-400 cursor-pointer"
                    >
                        <div className="text-center">
                            <img src="/cloud.png" alt="upload" className="mx-auto mb-2 w-10 h-10 sm:w-12 sm:h-12 object-contain" />
                            <div className="text-xs sm:text-sm">Upload Image/Video</div>
                        </div>
                    </div>

                    {previews.length > 0 && (
                        <div className="flex items-center gap-2 mt-3 overflow-x-auto">
                            <div className="flex gap-2">
                                {previews.map((preview) => (
                                    <div key={preview.id} className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-100 rounded-md border border-gray-200 overflow-hidden relative shrink-0">
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleRemovePreview(preview.id);
                                            }}
                                            className="absolute -top-3 -right-3 z-20 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 shadow"
                                            aria-label="remove"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="18" y1="6" x2="6" y2="18" />
                                                <line x1="6" y1="6" x2="18" y2="18" />
                                            </svg>
                                        </button>
                                        <div className="w-full h-full flex items-center justify-center">
                                            {preview.type.startsWith('video') ? (
                                                <video src={preview.url} className="w-full h-full object-cover" />
                                            ) : (
                                                <img src={preview.url} alt="preview" className="w-full h-full object-cover" />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-center sm:justify-end mt-4">
                    <button
                        type="submit"
                        className="w-full sm:w-44 h-12 text-white rounded-full hover:opacity-90"
                        style={{ background: PRIMARY_BUTTON_BG }}
                    >
                        Submit
                    </button>
                </div>
            </form>
        </div>
    );
}