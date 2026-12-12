// f = fondo: cuarto | noche | aula | univalle | boulevar
// m = música: tensa | neutra | esperanza
// c = color del fondo (0 gris … 1 color completo)
// izq/der = personaje: s (Santiago), n (Navegante Saturado), m (Mejor Versión)
// l = [quién habla, texto, pose]  pose: ojoscerrados | pensativo | sonrisa | sorpresa
// Cada clic cambia la pose de quien habla. Cambia lo que está en [corchetes] por tus datos reales.
const ESCENAS = [
// 1. Punto de partida y autodiagnóstico
{f:'noche',m:'tensa',c:.05,izq:'s',der:'n',ef:'reloj',l:[
 ['Santiago','Semana 1 del Reto EAA. Dos carreras, entregas por todos lados y yo pegado al celular...','sorpresa'],
 ['Navegante Saturado','Tranquilo, siempre he sobrevivido así.','ojoscerrados'],
 ['Santiago','Mis calificaciones iniciales fueron 0, 0, 2, 0, 2 y 4. Sobrevivir no es aprender bien. Voy a cambiar.','pensativo']]},
// 2. Plan de acción
{f:'aula',m:'tensa',c:.2,izq:'s',der:'n',l:[
 ['Navegante Saturado','¿Y por dónde piensas empezar?','pensativo'],
 ['Santiago','Con un plan de 6 metas: redes, Forest y puntualidad; sueño y comida; y leer cada día.','sonrisa'],
 ['Navegante Saturado','¿Seis metas? Qué ambicioso.','sorpresa']]},
// 3. Estrategias metacognitivas, herramientas y planeación
{f:'cuarto',m:'neutra',c:.35,izq:'s',der:'n',l:[
 ['Navegante Saturado','¿Y cómo vas a organizarte?','pensativo'],
 ['Santiago','Calendar, To Do y Notion para planear cada domingo, y Forest para concentrarme lunes y sábado.','sonrisa'],
 ['Navegante Saturado','¿Y eso sirve de algo?','sorpresa'],
 ['Santiago','Llego 10 minutos antes y con todo listo desde la noche anterior: puntualidad 96,43% y metacognitivas 72%.','sonrisa']]},
// 4. Redes sociales
{f:'cuarto',m:'neutra',c:.45,izq:'s',der:'n',ef:'notificacion',l:[
 ['Navegante Saturado','¿Y si vemos un reel más?','sorpresa'],
 ['Santiago','No, gracias. En la semana 4 bajé horas diarias en redes.','sonrisa'],
 ['Navegante Saturado','Qué aburrido eres... está bien, tú ganas.','ojoscerrados']]},
// 5. Altibajos
{f:'cuarto',m:'neutra',c:.55,izq:'s',der:'n',l:[
 ['Navegante Saturado','Mira el día 22: apenas 17%. ¿Ves? Esto no funciona.','sorpresa'],
 ['Santiago','Olvidé marcar las evidencias, pero tuve días perfectos al 100%: el 3, el 4 y el 18.','pensativo'],
 ['Santiago','Un mal día no borra el progreso. Mañana lo reintento.','sonrisa']]},
// 6. Sueño y alimentación
{f:'noche',m:'neutra',c:.65,izq:'s',der:'n',l:[
 ['Navegante Saturado','¿Dormir a las 10 p.m.? Imposible.','ojoscerrados'],
 ['Santiago','Mi sueño solo llegó a 32,14% y dejé las pantallas 2 horas antes.','pensativo'],
 ['Navegante Saturado','¿Y la comida?','pensativo'],
 ['Santiago','Alimentación: 39,29%. Cociné en casa, más frutas y verduras, menos gaseosas. Ya sé qué corregir.','sonrisa']]},
// 7. Lectura y emociones
{f:'univalle',m:'neutra',c:.75,izq:'s',der:'n',l:[
 ['Navegante Saturado','¿Y de dónde sacas tiempo para leer?','pensativo'],
 ['Santiago','Una hora diaria, por gusto. Leí 1984 y empecé a leer La Casa de los Espíritus.','sonrisa'],
 ['Santiago','Y cuando me estreso,respirar o caminar me ayuda a calmarme.','ojoscerrados']]},
// 8. Relaciones y autoestima
{f:'univalle',m:'neutra',c:.85,izq:'s',der:'n',l:[
 ['Navegante Saturado','Yo siempre cargaba todo solo. ¿Quién te ayudó a ti?','ojoscerrados'],
 ['Santiago','Mis padres y mis amigos de la U. Pedir apoyo también es una estrategia.','sonrisa'],
 ['Santiago','Y hoy me siento capaz.','sonrisa']]},
// 9. Antes y después + autonomía
{f:'aula',m:'esperanza',c:.95,izq:'n',der:'m',ef:'aplausos',l:[
 ['Navegante Saturado','¿De "0, 0, 2, 0, 2 y 4" a "8, 8, 9, 4, 5 y 7"? ¿Cómo lo lograste?','sorpresa'],
 ['Mejor Versión','Aprendí a medirme y a corregirme.','sonrisa'],
 ['Mejor Versión','Ya no espero indicaciones: planeo, reviso y ajusto. Eso es autonomía.','sonrisa']]},
// 10. Nuevas metas y cierre
{f:'boulevar',m:'esperanza',c:1,izq:'m',der:'n',ef:'aplausos',l:[
 ['Navegante Saturado','¿Y ahora qué sigue?','pensativo'],
 ['Mejor Versión','Mis metas: 2026 dormir mejor, 2027 sostener mis dos carreras y 2030 titularme como filósofo.','pensativo'],
 ['Navegante Saturado','Descansar para organizarte, y organizarte para titularte. Me gusta.','sonrisa'],
 ['Mejor Versión','No soy perfecto, pero hoy soy mejor que en la semana 1. Esto apenas empieza.','sonrisa']]}
];
