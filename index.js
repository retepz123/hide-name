export function hideName(name) {
  if (!/^[a-zA-Z\s]+$/.test(name) || name.trim().split(/\s+/).length < 2) {
    return 'Input provided is not a valid name.';
  }

  const names = name.trim().toUpperCase().split(/\s+/);
  const surname = names[names.length - 1];
  const firstNames = names.slice(0, -1);

  function maskFirstNames(names) {
    if (names.length <= 3) {
      return names;
    }
    return names.slice(0, 2) + '*'.repeat(names.length - 3) + names.slice(-1);
  }

  const maskedFirstNames = firstNames.map(maskFirstNames);
  const maskedSurname = surname[0] + '.';

  return maskedFirstNames.join(' ') + ' ' + maskedSurname;
}