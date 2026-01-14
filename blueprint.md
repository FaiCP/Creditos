# Blueprint: Aplicación de Calculadora de Préstamos en Angular

## Descripción General

Esta es una aplicación de calculadora de préstamos creada con Angular. Permite a los usuarios calcular los pagos mensuales de un préstamo en función del importe del mismo, el tipo de interés y el plazo del préstamo. La aplicación está construida utilizando las últimas características de Angular, incluyendo componentes independientes, señales para la gestión del estado y la nueva sintaxis de `@` para el control de flujo.

## Estilo, Diseño y Características

### Fase 1: Calculadora de Préstamos Básica
- **Arquitectura:**
    - Aplicación Angular inicializada con la CLI de Angular.
    - Todos los componentes son independientes (`standalone: true` implícito).
    - Se utiliza `ChangeDetectionStrategy.OnPush` en todos los componentes para un rendimiento optimizado.
- **Componentes:**
    - `AppComponent`: El componente raíz de la aplicación.
    - `HeaderComponent`: Muestra el encabezado de la aplicación.
    - `LoanCalculatorComponent`: Contiene la lógica principal y la interfaz de usuario de la calculadora.
- **Gestión del estado:**
    - Se utilizan `signal()` para gestionar el estado de las entradas del formulario (importe del préstamo, tipo de interés, plazo del préstamo).
    - Se utiliza `computed()` para calcular automáticamente el pago mensual cada vez que cambia una de las señales de entrada.
- **Plantillas:**
    - Se utiliza la sintaxis de control de flujo nativo (`@if`, `@for`).

### Fase 2: Mejoras de la interfaz de usuario/experiencia de usuario y características adicionales
- **Estilo y diseño:**
    - Se ha añadido un `box-shadow` y un `border-radius` al contenedor de la calculadora para darle un aspecto de tarjeta.
    - Se han mejorado los estilos de los grupos de entrada, las etiquetas y los campos de entrada para una mejor legibilidad y atractivo visual.
    - El diseño se ha hecho responsivo para diferentes tamaños de pantalla utilizando media queries.
- **Validación de formularios:**
    - Se han añadido señales computarizadas (`isLoanAmountValid`, `isInterestRateValid`, `isLoanTermValid`, `isFormValid`) para validar las entradas en tiempo real.
    - Las entradas deben ser mayores que cero.
- **Manejo de errores:**
    - Se muestran mensajes de error condicionalmente utilizando la sintaxis `@if` cuando un campo no es válido después de que el formulario ha sido enviado.
- **Funcionalidad añadida:**
    - Se ha añadido un botón "Calcular" que se activa sólo cuando el formulario es válido.
    - Se ha añadido un botón "Borrar" para restablecer los campos del formulario a sus valores por defecto.
    - El resultado del cálculo sólo se muestra después de pulsar el botón "Calcular" y si el formulario es válido.

## Plan Actual

### Fase 3: Mejoras de estilo y experiencia de usuario
- **Mejorar el encabezado:** Mejorar el estilo del componente del encabezado.
- **Mejorar los estilos globales:** Mejorar los estilos globales para una apariencia más pulida.
- **Añadir animaciones sutiles:** Añadir animaciones para mejorar la experiencia del usuario.
