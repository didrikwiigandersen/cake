'use client'

import { Input } from '@/components/ui/input';
import dynamic from 'next/dynamic';
import { Search } from 'lucide-react';

const AddressAutofill = dynamic(() => import('@mapbox/search-js-react').then(mod => mod.AddressAutofill), { ssr: false });

export default function AddressFinder() {
    return (
        <AddressAutofill
            accessToken={process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN}
            browserAutofillEnabled={true}
        >
            <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    type="text"
                    name="address-1"
                    autoComplete="address-line1 address-level1 address-level2 country-name"
                    placeholder="Search for an address..."
                    className="pl-10"
                />
            </div>
        </AddressAutofill>
    );
}