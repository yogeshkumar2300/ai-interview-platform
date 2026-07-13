const Card = ({ children }) => {
  return (
    <div className="rounded-2xl bg-white p-8 shadow-lg">
      {children}
    </div>
  );
};

export default Card;