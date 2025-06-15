'use client'

import { Input } from '@/components/ui/input';
import dynamic from 'next/dynamic';

const AddressAutofill = dynamic(() => import('@mapbox/search-js-react').then(mod => mod.AddressAutofill), { ssr: false });

export default function AddressFinder() {
    return (
        <AddressAutofill
            accessToken={process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN}
            browserAutofillEnabled={true}
        >
            <Input
                type="text"
                name="address-1"
                autoComplete="address-line1 address-level1 address-level2 country-name"
            />
        </AddressAutofill>
    );
}