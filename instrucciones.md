# APP Dragon Ball

    - Componentes:
          ng g c components/nombreComponente --skip-tests ✅
          ng g c pages/nombreComponente --skip-tests ✅

    - Services
          ng g s services/nombreServicio --skip-tests ✅
    
    - Interfaces
          ng g i interfaces/nombreInterface --type=interface ✅

    - RUTAS
          / => redirecto 'home'
          /home => charactersList
          /character/:id => characterView
          "**" => redirecto "home"

      - para poder hacer peticiones a un API en Angular necesito dos cosas: OBLIGATORIO
            - App-config.ts cargar provideHttpClient()
            - En el servicio que vaya ha hacer peticiones HTTP 
                - Inyectar el httpClient
