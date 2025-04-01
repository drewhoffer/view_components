import { Application } from "@hotwired/stimulus"
import viewComponentControllers from "./../../views/components/**/controller.js"

const application = Application.start()

// Configure Stimulus development experience
application.debug = false
window.Stimulus   = application


viewComponentControllers.forEach((controller) => {
  const { name, module } = controller
  
  // Tidy up controller name
  // ..--..--views--components--video-reviewer--controller.js => video-reviewer
  const controllerName = name
    .replaceAll('..--..--views--components--', '')
    .replaceAll('--controller.js', '')
  
  application.register(controllerName, module.default)
})

export { application }
