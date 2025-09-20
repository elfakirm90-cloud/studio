import { GraduationCap } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-card border-b shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <GraduationCap className="h-8 w-8 text-primary" />
        <h1 className="ml-3 text-2xl font-headline font-bold text-foreground">
          BacPro Éclair
        </h1>
      </div>
    </header>
  );
};

export default Header;
