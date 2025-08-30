import React from 'react'
import { clsx } from 'clsx'

const TextInput = ({ 
  label, 
  placeholder, 
  value, 
  onChange, 
  variant = 'default',
  icon: Icon,
  className,
  ...props 
}) => {
  const hasIcon = variant === 'withIcon' && Icon

  return (
    <div className={clsx('space-y-2', className)}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        {hasIcon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-gray-400" />
          </div>
        )}
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={clsx(
            'block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary text-base',
            hasIcon && 'pl-10'
          )}
          {...props}
        />
      </div>
    </div>
  )
}

export default TextInput