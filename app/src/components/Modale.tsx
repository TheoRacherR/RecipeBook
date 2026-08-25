import { type JSX } from "react"
import { TitlePage } from "@components/TitlePage";

interface ModaleProps {
  title: string;
  children: JSX.Element;
  onClose: () => void;
}

export const Modale = ({ children, title, onClose }: ModaleProps) => {

  return (
    <>
      <div className="back-modale" onClick={onClose}></div>
      <div className="modale bg-(--card) rounded-xl pt-8 pb-5 px-6 w-200 min-h-100">
        <TitlePage title={title} label="" />
        <div>
          {children}
        </div>
      </div>
    </>
  )
}
