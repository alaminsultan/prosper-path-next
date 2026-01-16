import { ReactNode } from "react";
import { ArrowRight, CheckCircle, Star } from "lucide-react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  icon,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles =
    "font-semibold rounded-lg transition-all inline-flex items-center justify-center gap-2";

  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 to-blue-800 text-white hover:shadow-lg",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
    outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`;

  if (props.href) {
    return (
      <a href={props.href} className={classes}>
        {children}
        {icon || <ArrowRight size={20} />}
      </a>
    );
  }

  return (
    <button className={classes} onClick={props.onClick} type={props.type}>
      {children}
      {icon || (variant === "primary" && <ArrowRight size={20} />)}
    </button>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function HeroSection({
  title,
  subtitle,
  cta,
  ctaHref,
  backgroundImage,
}: {
  title: string;
  subtitle: string;
  cta: string;
  ctaHref: string;
  backgroundImage?: string;
}) {
  return (
    <section
      className={`relative py-20 px-4 sm:px-6 lg:px-8 text-white overflow-hidden ${
        backgroundImage ? "" : "bg-gradient-to-r from-blue-600 to-blue-800"
      }`}
      style={
        backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}
      }
    >
      {backgroundImage && <div className="absolute inset-0 bg-black/40" />}
      <div className="relative max-w-7xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          {title}
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-blue-50 max-w-3xl mx-auto">
          {subtitle}
        </p>
        <Button href={ctaHref} size="lg">
          {cta}
        </Button>
      </div>
    </section>
  );
}

export function StatCard({
  icon: Icon,
  number,
  label,
}: {
  icon: any;
  number: string;
  label: string;
}) {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-4">
        <div className="p-4 bg-blue-100 rounded-full text-blue-600">
          <Icon size={32} />
        </div>
      </div>
      <p className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
        {number}
      </p>
      <p className="text-gray-600 font-medium">{label}</p>
    </div>
  );
}

export function TestimonialCard({ name, role, content, image }: any) {
  return (
    <Card className="flex flex-col">
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-gray-700 mb-4 flex-grow">{content}</p>
      <div className="flex items-center gap-3 pt-4 border-t">
        {image && (
          <img src={image} alt={name} className="w-10 h-10 rounded-full" />
        )}
        <div>
          <p className="font-semibold text-gray-900">{name}</p>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>
    </Card>
  );
}

export function FeatureItem({
  icon: Icon,
  title,
  description,
}: {
  icon: any;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0">
        <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100 text-blue-600">
          <Icon size={24} />
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}

export function SectionTitle({
  title,
  subtitle,
  centered = true,
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "text-center mb-12" : "mb-12"}>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}
