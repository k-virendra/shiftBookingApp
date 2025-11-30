import { format } from 'date-fns';

export const groupShiftsByDate = (shifts) => {
  const sortedShifts = [...shifts].sort((a, b) => a.startTime - b.startTime);
  
  const grouped = [];
  
  sortedShifts.forEach(shift => {
    const dateTitle = format(new Date(shift.startTime), 'MMM dd, yyyy'); 
    
    const lastGroup = grouped[grouped.length - 1];
    
    if (lastGroup && lastGroup.title === dateTitle) {
      lastGroup.data.push(shift);
    } else {
      grouped.push({ title: dateTitle, data: [shift] });
    }
  });

  return grouped;
};