
import { Meal } from '@/types';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

export const generateWeeklyReport = (meals: Meal[], startDate: Date, endDate: Date) => {
  const doc = new jsPDF();
  
  // Add title
  doc.setFontSize(20);
  doc.text('Weekly Meal Report', 105, 15, { align: 'center' });
  
  // Add date range
  doc.setFontSize(12);
  doc.text(`From: ${startDate.toLocaleDateString()} - To: ${endDate.toLocaleDateString()}`, 105, 25, { align: 'center' });
  
  // Add meal table
  const tableColumn = ["Date", "Meal", "Type", "Calories", "Protein", "Carbs", "Fat"];
  const tableRows: any[] = [];
  
  meals.forEach((meal) => {
    const mealDate = new Date(meal.date).toLocaleDateString();
    const mealData = [
      mealDate,
      meal.name,
      meal.type.charAt(0).toUpperCase() + meal.type.slice(1),
      meal.nutrition.calories,
      `${meal.nutrition.protein}g`,
      `${meal.nutrition.carbs}g`,
      `${meal.nutrition.fat}g`,
    ];
    tableRows.push(mealData);
  });
  
  doc.autoTable({
    head: [tableColumn],
    body: tableRows,
    startY: 35,
    theme: 'grid',
    styles: { fontSize: 10, cellPadding: 3 },
    headStyles: { fillColor: [45, 94, 64], textColor: [255, 255, 255] }, // Dark green
  });
  
  // Calculate nutritional totals
  const totalCalories = meals.reduce((sum, meal) => sum + meal.nutrition.calories, 0);
  const totalProtein = meals.reduce((sum, meal) => sum + meal.nutrition.protein, 0);
  const totalCarbs = meals.reduce((sum, meal) => sum + meal.nutrition.carbs, 0);
  const totalFat = meals.reduce((sum, meal) => sum + (meal.nutrition.fat || 0), 0);
  
  // Add nutritional summary
  const finalY = (doc as any).lastAutoTable.finalY + 10;
  doc.setFontSize(14);
  doc.text('Nutritional Summary', 14, finalY);
  
  doc.setFontSize(12);
  doc.text(`Total Calories: ${totalCalories} cal`, 14, finalY + 10);
  doc.text(`Total Protein: ${totalProtein}g`, 14, finalY + 20);
  doc.text(`Total Carbs: ${totalCarbs}g`, 14, finalY + 30);
  doc.text(`Total Fat: ${totalFat}g`, 14, finalY + 40);
  
  // Add health insights
  doc.setFontSize(14);
  doc.text('Health Insights', 14, finalY + 60);
  
  doc.setFontSize(12);
  doc.text('Doctor Recommendations:', 14, finalY + 70);
  doc.setFontSize(10);
  doc.text('Based on your meal logs, consider maintaining a balanced diet with', 14, finalY + 80);
  doc.text('adequate protein intake and a variety of vegetables for optimal health.', 14, finalY + 90);
  
  doc.setFontSize(12);
  doc.text('Hospital Research Insights:', 14, finalY + 105);
  doc.setFontSize(10);
  doc.text('Recent studies show that consistent meal tracking can improve dietary', 14, finalY + 115);
  doc.text('choices and support health management. Continue logging your meals regularly.', 14, finalY + 125);
  
  // Add footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(10);
    doc.text('MealWellness Report - Generated on ' + new Date().toLocaleDateString(), 105, 285, { align: 'center' });
  }
  
  return doc;
};

export const downloadWeeklyReport = (meals: Meal[], startDate: Date, endDate: Date) => {
  const doc = generateWeeklyReport(meals, startDate, endDate);
  doc.save(`MealWellness_Report_${startDate.toISOString().split('T')[0]}_${endDate.toISOString().split('T')[0]}.pdf`);
};

export const generateDailyReport = (meals: Meal[], date: Date) => {
  const doc = new jsPDF();
  
  // Add title
  doc.setFontSize(20);
  doc.text('Daily Meal Report', 105, 15, { align: 'center' });
  
  // Add date
  doc.setFontSize(12);
  doc.text(`Date: ${date.toLocaleDateString()}`, 105, 25, { align: 'center' });
  
  // Add meal table
  const tableColumn = ["Meal", "Type", "Time", "Calories", "Protein", "Carbs", "Fat"];
  const tableRows: any[] = [];
  
  meals.forEach((meal) => {
    const mealTime = new Date(meal.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const mealData = [
      meal.name,
      meal.type.charAt(0).toUpperCase() + meal.type.slice(1),
      mealTime,
      meal.nutrition.calories,
      `${meal.nutrition.protein}g`,
      `${meal.nutrition.carbs}g`,
      `${meal.nutrition.fat || 0}g`,
    ];
    tableRows.push(mealData);
  });
  
  doc.autoTable({
    head: [tableColumn],
    body: tableRows,
    startY: 35,
    theme: 'grid',
    styles: { fontSize: 10, cellPadding: 3 },
    headStyles: { fillColor: [45, 94, 64], textColor: [255, 255, 255] }, // Dark green
  });
  
  // Calculate nutritional totals
  const totalCalories = meals.reduce((sum, meal) => sum + meal.nutrition.calories, 0);
  const totalProtein = meals.reduce((sum, meal) => sum + meal.nutrition.protein, 0);
  const totalCarbs = meals.reduce((sum, meal) => sum + meal.nutrition.carbs, 0);
  const totalFat = meals.reduce((sum, meal) => sum + (meal.nutrition.fat || 0), 0);
  
  // Add nutritional summary
  const finalY = (doc as any).lastAutoTable.finalY + 10;
  doc.setFontSize(14);
  doc.text('Nutritional Summary', 14, finalY);
  
  doc.setFontSize(12);
  doc.text(`Total Calories: ${totalCalories} cal`, 14, finalY + 10);
  doc.text(`Total Protein: ${totalProtein}g`, 14, finalY + 20);
  doc.text(`Total Carbs: ${totalCarbs}g`, 14, finalY + 30);
  doc.text(`Total Fat: ${totalFat}g`, 14, finalY + 40);
  
  // Add footer
  doc.setFontSize(10);
  doc.text('MealWellness Report - Generated on ' + new Date().toLocaleDateString(), 105, 285, { align: 'center' });
  
  return doc;
};

export const downloadDailyReport = (meals: Meal[], date: Date) => {
  const doc = generateDailyReport(meals, date);
  doc.save(`MealWellness_DailyReport_${date.toISOString().split('T')[0]}.pdf`);
};
