export default function Button({
  children,
  variant = "primary",
  icon: Icon,
  iconPosition = "left",
  className = "",
  as: Component = "button",
  ...props
}) {
  const variantClass = {
    primary: "btn-agri-primary",
    accent: "btn-agri-accent",
    ghost: "btn-agri-ghost",
    outlineLight: "btn-agri-outline-light",
  }[variant] || "btn-agri-primary";

  return (
    <Component className={`btn-agri ${variantClass} ${className}`} {...props}>
      {Icon && iconPosition === "left" && <Icon size={17} />}
      {children}
      {Icon && iconPosition === "right" && <Icon size={17} />}
    </Component>
  );
}
