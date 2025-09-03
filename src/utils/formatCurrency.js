export const formatCurrency = (amount) => {
  // Requerimiento: separador de miles (ej: 25.000)
  // Usamos es-CL para punto como miles y $ delante cuando sea necesario.
  return amount.toLocaleString('es-CL')
}
