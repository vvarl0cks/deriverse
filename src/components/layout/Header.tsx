import Link from 'next/link';
import { WalletButton } from '@/components/wallet/WalletButton';

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/10 bg-black/20 px-6 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <Link href="/" className="text-xl font-bold text-white">
          Deriverse Analytics
        </Link>
      </div>
      <div className="flex items-center gap-4">
        <WalletButton />
      </div>
    </header>
  );
}
