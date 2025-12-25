import { v4 as uuidv4 } from 'uuid';

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface Quaternion {
  x: number;
  y: number;
  z: number;
  w: number;
}

export interface Component {
  type: string;
  data: any;
}

export class Entity {
  public id: string;
  public type: string;
  public position: Vector3;
  public rotation: Quaternion;
  public velocity: Vector3;
  public components: Map<string, Component>;

  constructor(type: string, position?: Vector3) {
    this.id = uuidv4();
    this.type = type;
    this.position = position || { x: 0, y: 0, z: 0 };
    this.rotation = { x: 0, y: 0, z: 0, w: 1 };
    this.velocity = { x: 0, y: 0, z: 0 };
    this.components = new Map();
  }

  public addComponent(type: string, data: any): void {
    this.components.set(type, { type, data });
  }

  public removeComponent(type: string): void {
    this.components.delete(type);
  }

  public getComponent(type: string): Component | undefined {
    return this.components.get(type);
  }

  public hasComponent(type: string): boolean {
    return this.components.has(type);
  }

  public update(deltaTime: number): void {
    // Update position based on velocity
    this.position.x += this.velocity.x * deltaTime;
    this.position.y += this.velocity.y * deltaTime;
    this.position.z += this.velocity.z * deltaTime;

    // Update components
    for (const component of this.components.values()) {
      // Component-specific update logic would go here
    }
  }

  public serialize(): any {
    return {
      id: this.id,
      type: this.type,
      position: this.position,
      rotation: this.rotation,
      velocity: this.velocity,
      components: Array.from(this.components.values()),
    };
  }

  public static deserialize(data: any): Entity {
    const entity = new Entity(data.type, data.position);
    entity.id = data.id;
    entity.rotation = data.rotation;
    entity.velocity = data.velocity;

    if (data.components) {
      for (const comp of data.components) {
        entity.addComponent(comp.type, comp.data);
      }
    }

    return entity;
  }
}
