export const getWhatsappByRoute = (route) => {
  let whatsapp

  switch (route) {
    case '/fgts':
      whatsapp = '4797401341'
      break

    default:
      whatsapp = '4797401341'
  }

  return whatsapp
}
