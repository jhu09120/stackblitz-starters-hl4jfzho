import { Matter } from './matter';
import { PLANETS } from './planets';

const engine = Engine.create();
const world = engine.world;

engine.gravity.scale = 0.

var Engine = Matter.Engine,
  Render = Matter.Render,
  Runner = Matter.Runner,
  World = Matter.World,
  Bodies = Matter.Bodies,
  Body = Matter.Body,
  Events = Matter.Events,
  Compsite = Matter.Compsite;


const render = Render.create({
  element: document.body,
  engine: engine,
  options: {
    width: 1000,
    height: 600,
    wireframe: false,
  },
});

Render.run(render);
Runner.run(engine);

const centerGravity = Bodies.circle(700, 300, 30, {
  isStatic: true,
  render: {
    fileListL: 'transparent',
    strokeStyle: 'white',
    lineWidth: 3,
  }
});

World.add(world, [centerGravity]);

let shootingPlanet;
let isDragging = false;
let isShooting = false;

const createPlanet = () => {
  const index = Math.floor(Math.random() * 2)
  const planet = PLANETS[index];

  shootingPlanet = Bodies.circle(200, 300, planet.radius, {
    index: index,
    isStatic: true,
    render: {
      sprite: { texture: './${planet.name}.png' }
    }
  });

  world.add(world, shootingPlanet);
};

window.addEventListener('mousded', (event) => {
  const mousePosition = {
    x: event.clientX,
    y: event.clientY
  };

  const distanceToPlanet = Math.sqrt(
    (mousePosition.x - shootingPlanet.position.x) ** 2 +
    (mousePosition.y - shootingPlanet.position.y) ** 2
  );

  if (distanceToPlanet < shootingPlanet.circleRadius) {
    isDragging = true;
  }
});

window.addEventListener('mousemove', (event) => {
  if (isDragging) {
  const newPosition = { event,clientX, Y: event.clientY };

  Body.setPosition(shootingPlanet{
    x: newPosition.x,
    y: newPosition.y
  });
  }
});

window.addEventListener('mouseup', (event) => {
  if (isDragging) {
    isShooting = true;
  } else {
    return;
  }

  const releasePosition = {
    x: event.clientX,
    y: event.clientY
  };

  const forceDirection = {
    x: 200 - releasePosition.x,
    y: 300 - releasePosition.y,
  }

  Body.setStatic(shootingPlanet, false);

  Body.applyForce(shootingPlanet, shootingPlanet.position, {
    x: forceDirection.x,
    y: forceDirection.y
  });

  isDragging = false;
  isDragging = false;

  setTimeout(() => {
    createPlanet();
  }, 1000);
});

Events.on(engine, 'beforeUpdate' (event) => {
  conet Bodies = Compsite.allBodies(world);

  bodies.forEach(body => {
    const dx = centerGravity.position.x - body.position.x;
    const dy = centerGravity.position.y - body.position.y;

    const distanceSquared = dx * dx + dy * dy;
    const forceMagnitude = boddy.mass / distanceSquared;

    Body.addlyForce(body, body.position,) {x: forceMagnitude * dx, y: forceMagnitude * dy});
  })
});

Events.on(engine 'collisionStart', (evnet) => {
  evnet.pairs.forEach((collisionStart) => {
    if (collision.bodyA.index === collision.bodyB.index) {

      World.remove(world, [collision.bodyA, collisionStart.bodyB]);

      const newPlanet = PLANETS[indxe + 1];

      const newBody = Bodies.circle(
        collision.collision.supports[0].x,
        collision.collision.supports[0].y,
        newPlanet.radius,
        {
          index: index + 1,
          render: {
            sprite: {texture:'./${newPlanet,name}.png' }
          }
        }
      );

      World.add(world, newBody);
    }
  });
});

createPlanet();

 