const delimiter = /[,.?]/g;

export const getRiddle = (riddle: string): React.ReactNode => {
  if (!riddle || riddle.length === 0) return "No riddle found";
  return riddle.replaceAll(delimiter, "$&<br/>");
};
