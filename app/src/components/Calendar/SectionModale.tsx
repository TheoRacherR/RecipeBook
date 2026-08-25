import { Input } from "@components/Input";
import { Table } from "@components/Table";

interface SectionModaleProps {
  title: string;
  date: Date;
  open: boolean;
  onOpen: () => void;
}

export const SectionModale = ({ title, open, onOpen }: SectionModaleProps) => {
  return (
    <div className="flex flex-col gap-3 w-full">
      <p className="text-(--accent) text-2xl font-(family-name:--serif)">
        {title} :
      </p>
      <div
        className="border-r-4! border-(--accent)! relative bg-gray-100 rounded-xl p-6 cursor-pointer hover:bg-gray-50"
        onClick={onOpen}
      >
        <svg
          className="mx-auto"
          viewBox="0 0 24 24"
          fill="none"
          width="30"
          height="30"
        >
          <path
            d="M6 12H18M12 6V18"
            stroke="#364153"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>
        </svg>
      </div>
      {open && (
        <>
          <Input
            nativeOptions={{ placeholder: "Rechercher une recette…" }}
            icon={
              <svg
                className="absolute left-4 top-[68%] -translate-y-1/2"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B5C48"
                stroke-width="2"
                opacity="0.5"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            }
            className="w-full! mt-10"
          />
          <Table
            headTable={['Nom', 'Catégorie', 'Unité']}
            ingredientList={[
              { title: "Farine", category: "Épicerie", unity: "g" },
              { title: "Farine", category: "Épicerie", unity: "g" },
            ]}
          />
        </>
      )}
    </div>
  );
};
