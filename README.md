# Hello World Library

A simple TypeScript library component that displays a "Hello World" message with an optional parameter. This library can be integrated into React, Angular, or any other JavaScript/TypeScript application.

## Installation

```bash
npm install hello-world-lib
```

## Usage

### Basic Usage

```typescript
import { HelloWorld } from 'hello-world-lib';

// Without parameter - displays "Hello World"
const hello1 = new HelloWorld();
console.log(hello1.getMessage()); // "Hello World"

// With parameter - displays "Hello World John"
const hello2 = new HelloWorld({ name: 'John' });
console.log(hello2.getMessage()); // "Hello World John"
```

### Render to DOM

```typescript
import { HelloWorld } from 'hello-world-lib';

const hello = new HelloWorld({ name: 'World' });
document.body.appendChild(hello.render());
```

### Integration with React

```tsx
import { HelloWorld } from 'hello-world-lib';
import { useEffect, useRef } from 'react';

function HelloWorldComponent({ name }: { name?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const hello = new HelloWorld({ name });
      containerRef.current.appendChild(hello.render());
    }
  }, [name]);

  return <div ref={containerRef}></div>;
}
```

### Integration with Angular

```typescript
import { Component, Input, OnInit, ElementRef } from '@angular/core';
import { HelloWorld } from 'hello-world-lib';

@Component({
  selector: 'app-hello-world',
  template: ''
})
export class HelloWorldComponent implements OnInit {
  @Input() name?: string;

  constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    const hello = new HelloWorld({ name: this.name });
    this.elementRef.nativeElement.appendChild(hello.render());
  }
}
```

## API

### `HelloWorld`

#### Constructor

```typescript
constructor(options?: HelloWorldOptions)
```

- `options.name` (optional): A string to append to "Hello World"

#### Methods

- `getMessage(): string` - Returns the message string
- `render(): HTMLElement` - Returns a styled div element containing the message

## Building

```bash
npm install
npm run build
```

## License

MIT
