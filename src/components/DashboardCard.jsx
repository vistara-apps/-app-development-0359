import React from 'react'
import { clsx } from 'clsx'

const DashboardCard = ({ 
  title, 
  value, 
  change, 
  trend, 
  icon: Icon, 
  variant = 'default',
  className 
}) => {
  const isCompact = variant === 'compact'
  
  return (
    <div className={clsx(
      'bg-surface rounded-lg shadow-card p-6 border border-gray-100',
      isCompact && 'p-4',
      className
    )}>
      <div className="flex items-center justify-between">
        <div className={clsx('flex-1', isCompact && 'space-y-1')}>
          <p className={clsx(
            'font-medium text-gray-600',
            isCompact ? 'text-sm' : 'text-base'
          )}>
            {title}
          </p>
          <p className={clsx(
            'font-bold text-gray-900',
            isCompact ? 'text-xl' : 'text-2xl'
          )}>
            {value}
          </p>
          {change && (
            <div className="flex items-center space-x-1">
              <span className={clsx(
                'text-sm font-medium',
                trend === 'up' ? 'text-green-600' : 'text-red-600'
              )}>
                {trend === 'up' ? '+' : ''}{change}
              </span>
              <span className="text-xs text-gray-500">vs last month</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className={clsx(
            'rounded-md bg-gray-50 p-3',
            isCompact && 'p-2'
          )}>
            <Icon className={clsx(
              'text-gray-600',
              isCompact ? 'h-4 w-4' : 'h-6 w-6'
            )} />
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardCard