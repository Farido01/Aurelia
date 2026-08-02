interface AvatarProps {
  name: string;
  src?: string;
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

export function Avatar({ name, src }: AvatarProps) {
  return src ? (
    <img className="h-10 w-10 rounded-full object-cover" src={src} alt={name} />
  ) : (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 text-sm font-semibold text-white">
      {getInitials(name)}
    </div>
  );
}
