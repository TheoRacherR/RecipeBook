import { useEffect, useState } from "react";
import { Input } from "@components/Input";

interface InputSelectorProps {
  label?: string;
  className?: string;
  nativeOptions: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >;
}

export const InputSelector = ({ label, className, nativeOptions }: InputSelectorProps) => {

  const [listResult, setListResult] = useState<unknown[]>([]);

  useEffect(() => {
    if(nativeOptions.value === '' && listResult.length > 0) {
      // deleteList();
    } else {
      const timer = setTimeout(() => {
        setListResult([]);
      }, 1000);
      return () => clearTimeout(timer);
    }

  }, [nativeOptions.onChange]);

  return (
    <div>
      <Input label={label} className={className} nativeOptions={nativeOptions}/>
        <div className='absolute ml-3 w-8/10 bg-red-600 z-100'>
          <p>fdjgfd</p>
          <p>fdjgfd</p>
          <p>fdjgfd</p>
          <p>fdjgfd</p>
          <p>fdjgfd</p>
          <p>fdjgfd</p>
        </div>
    </div>
  )
}
