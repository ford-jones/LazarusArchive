import { ignition } from './server'

const PORT = process.env.PORT
const server = ignition()

// Accept bindings from all local network interfaces, not just the host
server.listen(PORT, "0.0.0.0", () => {
  console.log('Listening on port', PORT)
})
