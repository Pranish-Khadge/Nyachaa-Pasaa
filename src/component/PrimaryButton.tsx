interface ButtonPropType {
  text: string;
  onClick?: () => void;
}

const PrimaryButton = ({ text, onClick }: ButtonPropType) => {
  return (
    <div
      onClick={onClick}
      className=" rounded-lg
      w-fit
        border border-transparent 
        px-6 py-2.5 
        text-m font-medium 
        text-white
        bg-black
        shadow-sm
        transition-all duration-200 
        hover:border-[#646cff] hover:shadow-md
        focus:outline-none focus:ring-2 focus:ring-[#646cff] focus:ring-offset-2
        active:scale-95
  "
    >
      {text}
    </div>
  );
};
export default PrimaryButton;
