export function useDateFormat() {
  const monthNames = [
    "Jan",
    "Fév",
    "Mar",
    "Avr",
    "Mai",
    "Juin",
    "Juil",
    "Août",
    "Sep",
    "Oct",
    "Nov",
    "Déc",
  ];

  const formatDate = (dateString?: string): string => {
    if (!dateString) return "";

    // Handle year-only format (e.g., "2003")
    if (dateString.length === 4) {
      return dateString;
    }

    const [year, month] = dateString.split("-");
    if (!month) return year;

    const monthIndex = parseInt(month) - 1;
    return `${monthNames[monthIndex]} ${year}`;
  };

  const formatDateRange = (start?: string, end?: string): string => {
    const startFormatted = formatDate(start);
    const endFormatted = end ? formatDate(end) : "Aujourd'hui";
    return `${startFormatted} - ${endFormatted}`;
  };

  return { formatDate, formatDateRange };
}
