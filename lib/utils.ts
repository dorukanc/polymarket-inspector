export const downloadCSV = (data: any[], filename: string) => {
  if (!data.length) return;
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(fieldName => {
      const val = row[fieldName];
      const escapedVal = typeof val === 'string' ? val.replace(/"/g, '""') : val;
      return typeof val === 'string' ? `"${escapedVal}"` : val;
    }).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const copyToClipboard = async (data: any[]): Promise<boolean> => {
  if (!data.length) return false;
  
  const cleanData = data.map(item => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { asset, hash, ...rest } = item;
    if (rest.timestamp) {
      return { ...rest, date: new Date(rest.timestamp).toISOString() };
    }
    return rest;
  });

  const text = JSON.stringify(cleanData, null, 2);
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy', err);
    return false;
  }
};
