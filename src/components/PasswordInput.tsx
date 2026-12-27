'use client';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function PasswordInput({ placeholder }: { placeholder: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input 
        name="password"
        type={show ? 'text' : 'password'} 
        placeholder={placeholder} 
        className="w-full p-2 border border-border pr-10" 
        required 
      />
      <button 
        type="button" 
        onClick={() => setShow(!show)}
        className="absolute right-2 top-2 text-muted-foreground"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
