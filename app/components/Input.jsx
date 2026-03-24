export function Input({ type, name }) {
  return (
    <input
      type={type}
      name={name}
      id={name}
      className="border border-gray-300 p-4 rounded-lg block w-full"
    />
  );
}
