import * as React from "react"
import { cn } from "@/lib/utils"
import { Eye, EyeOff } from "lucide-react"

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> { }

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, ...props }, ref) => {
        const [showPassword, setShowPassword] = React.useState(false)
        const isPassword = type === "password"
        const inputType = isPassword && showPassword ? "text" : type

        return (
            <div className="relative w-full">
                <input
                    type={inputType}
                    className={cn(
                        "flex h-12 w-full rounded-xl bg-gray-50 px-4 py-3 text-base transition-all duration-200",
                        "border-2 border-transparent",
                        "placeholder:text-gray-400",
                        "focus:outline-none focus:bg-white focus:border-primary/30 focus:shadow-md",
                        "disabled:cursor-not-allowed disabled:opacity-50",
                        "file:border-0 file:bg-transparent file:text-sm file:font-medium",
                        isPassword && "pr-12",
                        className
                    )}
                    ref={ref}
                    {...props}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                        tabIndex={-1}
                    >
                        {showPassword ? (
                            <EyeOff className="h-5 w-5" />
                        ) : (
                            <Eye className="h-5 w-5" />
                        )}
                    </button>
                )}
            </div>
        )
    }
)
Input.displayName = "Input"

export { Input }
