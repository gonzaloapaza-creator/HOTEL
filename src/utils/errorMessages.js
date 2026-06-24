export const getFriendlyErrorMessage = (error, fallback = 'No pudimos completar la acción solicitada.') => {
  const rawMessage = String(error?.message || error || '').toLowerCase();
  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;

  if (isOffline) {
    return 'No hay conexión a internet. Revisa tu red y vuelve a intentarlo.';
  }

  if (rawMessage.includes('abort') || rawMessage.includes('timeout') || rawMessage.includes('time')) {
    return 'La conexión está tardando más de lo esperado. Puedes recargar la página o intentarlo nuevamente.';
  }

  if (rawMessage.includes('failed to fetch') || rawMessage.includes('network') || rawMessage.includes('typeerror') || rawMessage.includes('red')) {
    return 'No se pudo conectar con el servidor. Revisa tu conexión o intenta recargar la página.';
  }

  if (rawMessage.includes('500') || rawMessage.includes('internal')) {
    return 'El servidor tuvo un problema temporal. Intenta nuevamente en unos minutos.';
  }

  if (rawMessage.includes('404')) {
    return 'No se encontró la información solicitada. Recarga la página para actualizar los datos.';
  }

  if (rawMessage.includes('401') || rawMessage.includes('403')) {
    return 'No tienes permiso para realizar esta acción. Verifica tus datos o intenta más tarde.';
  }

  if (rawMessage.includes('formato') || rawMessage.includes('json') || rawMessage.includes('unexpected')) {
    return 'La información recibida no tiene el formato esperado. Recarga la página para volver a sincronizar.';
  }

  return fallback;
};

export const getFallbackNotice = (sectionName) => `Mostrando información local de ${sectionName}. Algunos datos podrían no estar actualizados.`;
