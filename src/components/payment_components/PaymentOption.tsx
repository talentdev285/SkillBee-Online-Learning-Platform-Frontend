import React from "react";

interface PaymentOptionProps {
  id: string;
  name: string;
  imageSrc: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export const PaymentOption: React.FC<PaymentOptionProps> = ({
  id,
  name,
  imageSrc,
  isSelected,
  onSelect,
}) => {
  return (
    <div
      className={`
        flex items-center p-4 rounded-xl cursor-pointer border-2
        transition-all duration-[var(--transition-speed)] ease-in-out
        ${
          isSelected
            ? "border-[var(--color-accent)] bg-[var(--color-accent)]/10 shadow-[var(--shadow-sm)]"
            : "border-gray-200 bg-[var(--color-bg-interactive)] hover:border-[var(--color-border-hover)] hover:shadow-[var(--shadow-sm)]"
        }
        transform hover:scale-[1.02]
      `}
      onClick={() => onSelect(id)}
    >
      <input
        type="radio"
        id={id}
        name="paymentMethod"
        checked={isSelected}
        onChange={() => onSelect(id)}
        className="hidden" // Hide default radio button
      />
      <div
        className={`
          w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0
          ${
            isSelected
              ? "border-[var(--color-accent)] bg-[var(--color-accent)]"
              : "border-gray-400 bg-white"
          }
          transition-colors duration-[var(--transition-speed)]
        `}
      >
        {isSelected && (
          <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
        )}
      </div>

      <img
        src={imageSrc}
        alt={name}
        className="w-9 h-9 object-contain ml-4 mr-3"
      />
      <span className="text-base font-medium text-[var(--color-text-primary)]">
        {name}
      </span>
    </div>
  );
};
