export class HelloWorld extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  static get observedAttributes() {
    return ['name'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  private render() {
    const name = this.getAttribute('name');
    const baseMessage = "Hello World";
    const message = name ? `${baseMessage} ${name}` : baseMessage;

    if (this.shadowRoot) {
      this.shadowRoot.innerHTML = `
        <div style="padding: 10px; font-family: Arial, sans-serif;">
          ${message}
        </div>
      `;
    }
  }
}

// Register the custom element
if (typeof window !== 'undefined' && !customElements.get('hello-world')) {
  customElements.define('hello-world', HelloWorld);
}
