import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Loader2, Check, ChevronDown } from "lucide-react";

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

export const AuthInput = React.forwardRef<HTMLInputElement, AuthInputProps>(
    ({ className, label, id, ...props }, ref) => {
        return (
            <div className="space-y-2">
                <label
                    htmlFor={id}
                    className="text-sm font-medium text-gray-300 tracking-wide"
                >
                    {label}
                </label>
                <div className="relative group">
                    <input
                        id={id}
                        className={cn(
                            "flex h-12 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-gray-500",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:border-blue-500/50",
                            "transition-all duration-300 ease-out",
                            "hover:bg-white/10 hover:border-white/20",
                            className
                        )}
                        ref={ref}
                        {...props}
                    />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>
            </div>
        );
    }
);
AuthInput.displayName = "AuthInput";

interface AuthButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    isLoading?: boolean;
}

export const AuthButton = React.forwardRef<HTMLButtonElement, AuthButtonProps>(
    ({ className, children, isLoading, ...props }, ref) => {
        return (
            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                    "relative flex items-center justify-center w-full h-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold tracking-wide shadow-lg shadow-blue-500/20",
                    "hover:shadow-blue-500/40 hover:brightness-110",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "transition-all duration-300",
                    className
                )}
                disabled={isLoading}
                ref={ref}
                {...props}
            >
                {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                {children}
            </motion.button>
        );
    }
);
AuthButton.displayName = "AuthButton";

// Role Selector Component
export type UserRole = "Admin" | "Analyst" | "Client";

interface RoleSelectorProps {
    selectedRole: UserRole;
    onSelectRole: (role: UserRole) => void;
}

export function RoleSelector({ selectedRole, onSelectRole }: RoleSelectorProps) {
    const roles: UserRole[] = ["Admin", "Analyst", "Client"];
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <div className="space-y-2 relative">
            <label className="text-sm font-medium text-gray-300 tracking-wide">
                Select Role
            </label>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "flex items-center justify-between w-full h-12 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white",
                    "hover:bg-white/10 hover:border-white/20 transition-all duration-300",
                    "focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                )}
            >
                <span className="flex items-center gap-2">
                    <span className={cn(
                        "w-2 h-2 rounded-full",
                        selectedRole === "Admin" ? "bg-red-500" :
                            selectedRole === "Analyst" ? "bg-blue-500" : "bg-green-500"
                    )} />
                    {selectedRole}
                </span>
                <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform", isOpen && "rotate-180")} />
            </button>

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-2 z-50 bg-[#1a1a1a] border border-white/10 rounded-xl shadow-xl overflow-hidden"
                >
                    {roles.map((role) => (
                        <button
                            key={role}
                            type="button"
                            onClick={() => {
                                onSelectRole(role);
                                setIsOpen(false);
                            }}
                            className="flex items-center justify-between w-full px-4 py-3 text-sm text-left text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                            <span className="flex items-center gap-2">
                                <span className={cn(
                                    "w-2 h-2 rounded-full",
                                    role === "Admin" ? "bg-red-500" :
                                        role === "Analyst" ? "bg-blue-500" : "bg-green-500"
                                )} />
                                {role}
                            </span>
                            {selectedRole === role && <Check className="w-4 h-4 text-blue-500" />}
                        </button>
                    ))}
                </motion.div>
            )}
        </div>
    );
}
