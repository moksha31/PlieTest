import React from 'react';
import { TouchableOpacity, TouchableOpacityProps, ViewStyle } from 'react-native';

interface Props extends TouchableOpacityProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
}

const PressableButton: React.FC<Props> = ({ 
  children, 
  style, 
  activeOpacity = 0.5, 
  ...props 
}) => {
  const defaultHitSlop = { 
    top: 10, 
    bottom: 10, 
    left: 10, 
    right: 10 
  };

  return (
    <TouchableOpacity
      activeOpacity={activeOpacity}
      hitSlop={props.hitSlop || defaultHitSlop}
      style={style}
      {...props}
    >
      {children}
    </TouchableOpacity>
  );
};

export default PressableButton;
