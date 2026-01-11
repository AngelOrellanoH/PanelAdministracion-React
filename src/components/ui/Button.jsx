import { forwardRef } from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const VARIANT = {
    primary:  "bg-black text-white hover:bg-neutral-900",
    outline:  "bg-white text-black border border-neutral-200 hover:bg-neutral-50",
    ghost:    "bg-transparent text-black hover:bg-neutral-100",
    muted:    "bg-neutral-100 text-neutral-600 hover:bg-neutral-200",
    danger:   "bg-red-600 text-white hover:bg-red-700",
    subtle:   "bg-white text-neutral-500 border border-neutral-200 hover:text-black",
};

const SIZE = {
    sm: "h-9 px-3 text-sm rounded-lg",
    md: "h-10 px-4 text-[0.95rem] rounded-xl",
    lg: "h-12 px-5 text-base rounded-xl",
};

const BASE =  "inline-flex items-center justify-center gap-2 font-medium transition-colors hover:cursor-pointer focus:outline-none focus:ring-2 focus:ring-black disabled:opacity-50 disabled:pointer-events-none select-none disabled:cursor-default";

const Button = forwardRef(
    (
        {
            as: Comp = "button",
            variant = "primary",
            size = "md",
            fullWidth = false,
            leftIcon: LeftIcon,
            rightIcon: RightIcon,
            className,
            children,
            ...props
          },
          ref
    ) => {
        return (
            <Comp
                ref={ref}
                className={cx(
                    BASE,
                    VARIANT[variant],
                    SIZE[size],
                    fullWidth && "w-full",
                    className
                )}
                {...props}
            >
                {LeftIcon && <LeftIcon className="w-4 h-4" />}
                <span>{children}</span>
                {RightIcon && <RightIcon className="w-4 h-4" />}
            </Comp>
        )
    }
)

export default Button;
