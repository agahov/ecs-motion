I want to config agent for ecs base 2d web game.

please fill main files from this doc.
AGENTS.md 

I want to config iteration process, with constatly improve agent flow,  codebase and esasy to 
add new feature
    reuse existng systems, add types config for game logic description. so i want tags  (ui, game logic, base system, )   for feature, structure for feature description  and put to the flow with pattent.   
not too string on start but add flow for existiong pattens and free form for new one, and than flow to specify new one

so i need for start
fill base docs
define workflow
start first feature

tech.md - stack (web 2d:
	pixijs
	matter-js
	https://github.com/hmans/miniplex
	ts, zod
	vue, tailwindcss,
	...
)
DESIGN.md (ECS, VUE)
GLOSARY.md (terms)
PATTERNS.md (systems plus forces) or vue to ecs patten, any other patterns
ROADMAP.md (current feature, top map)


game-config.json
 - game size, other general data for game

skills:
write feature spec(with grill)  ->
grooming(agents or skill that find forces)  || or find out new one ->  plan + tasks + unit test

(sub agent? )implement -> run test

e2e test for long pipe of features
	init data, run, check
	may be remove unit test?
->  






arctypes
init data
ecs pattens


examples for systems, please add your own if i miss.  
base flow 
    Movement
	    RotationIn Place
	    Smooth Rotation
	    MoveByTrajectory
	    Acceleration
	Collision
		Collide
		Sencor 
		 
    


specific flow (example)
		YELLO POINT PLUSE NEAR BLUE
		Red like fast direct movement




Pattens + force
	Data
	State
	Marker
	Relations
	Timer





Development flow


- init.
	- define build
	- define ui <->  canvas bridge (here need feature and run process  ) 
	- config game size 
	- menu?
	- init game 
		- create init entities
		- start

add game feature -> spec
feature to systems doc. (comps)
if force exist 
or add new patten with force and examples 

implement systems

test feature







