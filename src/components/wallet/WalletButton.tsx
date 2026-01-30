'use client';

import { useAppKit } from '@reown/appkit/react';
import { useAppKitAccount } from '@reown/appkit/react';
import { Button } from '@/components/ui/button';
import { truncateAddress } from '@/lib/utils/format';

export function WalletButton() {
    const { open } = useAppKit();
    const { address, isConnected } = useAppKitAccount();

    return (
        <Button
            onClick={() => open()}
            variant={isConnected ? "outline" : "default"}
            className="font-medium"
        >
            {isConnected ? truncateAddress(address?.toString() || '') : 'Connect Wallet'}
        </Button>
    );
}
