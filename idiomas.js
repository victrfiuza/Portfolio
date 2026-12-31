// Português, inglês e espanhol, nas duas versões.
// O texto do site é escrito em português; aqui fica a tradução de cada trecho: [português, inglês, espanhol].
const textos = [
  // menu e botões
  ['Home', 'Home', 'Inicio'],
  ['Sobre', 'About', 'Sobre mí'],
  ['Experiência', 'Experience', 'Experiencia'],
  ['Projetos', 'Projects', 'Proyectos'],
  ['Formação', 'Education', 'Formación'],
  ['Contato', 'Contact', 'Contacto'],
  ['Menu', 'Menu', 'Menú'],
  ['Fechar', 'Close', 'Cerrar'],
  ['Idioma', 'Language', 'Idioma'],
  ['Versão original', 'Original version', 'Versión original'],
  ['Ver versão original', 'See the original version', 'Ver la versión original'],
  ['Ver versão com IA', 'See the AI version', 'Ver la versión con IA'],
  ['Ver no GitHub', 'See it on GitHub', 'Ver en GitHub'],

  // home
  ['Portfólio de Victor Fiuza, desenvolvedor Full Stack: C#, .NET, React e TypeScript.', 'Portfolio of Victor Fiuza, Full Stack developer: C#, .NET, React and TypeScript.', 'Portafolio de Victor Fiuza, desarrollador Full Stack: C#, .NET, React y TypeScript.'],
  ['Desenvolvedor Full Stack', 'Full Stack Developer', 'Desarrollador Full Stack'],
  ['Trabalho com C#, .NET, React e TypeScript.', 'I work with C#, .NET, React and TypeScript.', 'Trabajo con C#, .NET, React y TypeScript.'],
  ['Trabalho com C#, .NET, React e TypeScript, da interface às APIs e à nuvem.', 'I work with C#, .NET, React and TypeScript, from the interface to the APIs and the cloud.', 'Trabajo con C#, .NET, React y TypeScript, de la interfaz a las APIs y la nube.'],
  ['Hoje estou na Processor, em um ecossistema com muitos microsserviços.', "Today I'm at Processor, in an ecosystem with lots of microservices.", 'Hoy estoy en Processor, en un ecosistema con muchos microservicios.'],
  ['esse portfolio tem a base do primeiro que eu fiz, em 2022, inspirado no site do baterista travis barker.', "this portfolio is based on the first one i made, in 2022, inspired by drummer travis barker's website.", 'este portafolio tiene la base del primero que hice, en 2022, inspirado en el sitio del baterista travis barker.'],
  ['o da foto sou eu, criança, recriado na capa de um dos meus álbuns favoritos: hotel diablo, do machine gun kelly.', "that's me in the photo, as a kid, recreated on the cover of one of my favorite albums: hotel diablo, by machine gun kelly.", 'el de la foto soy yo, de niño, recreado en la portada de uno de mis álbumes favoritos: hotel diablo, de machine gun kelly.'],
  ['também tem uma versão utilizando inteligência artificial.', "there's also a version made with artificial intelligence.", 'también hay una versión hecha con inteligencia artificial.'],
  ['Versão utilizando inteligência artificial. A original foi feita antes da IA.', 'Version made with artificial intelligence. The original was made before AI.', 'Versión hecha con inteligencia artificial. La original se hizo antes de la IA.'],
  ['Victor criança, em uma recriação da capa do álbum Hotel Diablo', 'Victor as a kid, in a recreation of the Hotel Diablo album cover', 'Victor de niño, en una recreación de la portada del álbum Hotel Diablo'],

  // sobre
  ['Opa! Obrigado pela visita!', 'Hey! Thanks for stopping by!', '¡Hola! ¡Gracias por la visita!'],
  ['Eu sou o Victor', "I'm Victor", 'Soy Victor'],
  ['Praticamente cresci no computador. Com uns 13 anos eu já fazia mods para Minecraft e aprendi a subir um servidor para jogar com os amigos. Foi aí que a programação começou para mim.', 'I practically grew up at the computer. At around 13 I was already making Minecraft mods, and I learned to run a server to play with my friends. That is where programming started for me.', 'Prácticamente crecí frente a la computadora. Con unos 13 años ya hacía mods para Minecraft y aprendí a montar un servidor para jugar con mis amigos. Ahí empezó la programación para mí.'],
  ['Sou formado em Análise e Desenvolvimento de Sistemas pela UNISINOS. Passei pela Nelogica investigando incidentes em sistemas do mercado financeiro e, desde 2024, trabalho como Full Stack.', 'I have a degree in Systems Analysis and Development from UNISINOS. At Nelogica I investigated incidents in financial market systems and, since 2024, I have worked as a Full Stack developer.', 'Soy graduado en Análisis y Desarrollo de Sistemas por la UNISINOS. Pasé por Nelogica investigando incidentes en sistemas del mercado financiero y, desde 2024, trabajo como Full Stack.'],
  ['Fora do código, jogo de tudo, e corrida é no volante, um G29. Também toco guitarra e violão, uso impressora 3D e mexo com hardware.', 'Outside of code, I play all kinds of games, and racing is done with a wheel, a G29. I also play electric and acoustic guitar, use a 3D printer and tinker with hardware.', 'Fuera del código, juego de todo, y las carreras son con volante, un G29. También toco la guitarra eléctrica y la acústica, uso una impresora 3D y trasteo con hardware.'],

  // experiência
  ['Por onde eu passei', "Where I've worked", 'Por dónde pasé'],
  ['2025 até hoje', '2025 to today', '2025 hasta hoy'],
  ['2024 a 2025', '2024 to 2025', '2024 a 2025'],
  ['2023 a 2024', '2023 to 2024', '2023 a 2024'],
  ['Desenvolvo e mantenho APIs, interfaces e microsserviços, com testes, code review e investigação de incidentes em produção.', 'I build and maintain APIs, interfaces and microservices, with testing, code review and investigation of production incidents.', 'Desarrollo y mantengo APIs, interfaces y microservicios, con pruebas, code review e investigación de incidentes en producción.'],
  ['Conduzi do zero a migração de uma integração de IA generativa para outra plataforma.', 'I led, from scratch, the migration of a generative AI integration to another platform.', 'Conduje desde cero la migración de una integración de IA generativa a otra plataforma.'],
  ['Trabalhei do front-end ao back-end em uma aplicação web de segurança: refatorei a arquitetura com SOLID, criei APIs e integrações e cuidei do deploy em Linux.', 'I worked from front end to back end on a security web application: I refactored the architecture with SOLID, built APIs and integrations, and took care of the Linux deployment.', 'Trabajé del front-end al back-end en una aplicación web de seguridad: refactoricé la arquitectura con SOLID, creé APIs e integraciones y me encargué del despliegue en Linux.'],
  ['Também testei a segurança do front-end e das APIs e corrigi as vulnerabilidades encontradas.', 'I also tested the security of the front end and the APIs, and fixed the vulnerabilities I found.', 'También probé la seguridad del front-end y de las APIs y corregí las vulnerabilidades encontradas.'],
  ['Agente de suporte, depois analista de incidentes', 'Support agent, then incident analyst', 'Agente de soporte, después analista de incidentes'],
  ['Comecei no suporte às plataformas Profit, Vector e BlackArrow, com atendimento também aos canais internacionais. Depois passei a investigar falhas pelos logs, em contato direto com o time de desenvolvimento.', 'I started in support for the Profit, Vector and BlackArrow platforms, also covering the international channels. Then I moved on to investigating failures through the logs, in direct contact with the development team.', 'Empecé en el soporte de las plataformas Profit, Vector y BlackArrow, atendiendo también los canales internacionales. Después pasé a investigar fallas en los logs, en contacto directo con el equipo de desarrollo.'],
  ['Desenvolvi automações para o mercado financeiro em NTSL.', 'I built automations for the financial market in NTSL.', 'Desarrollé automatizaciones para el mercado financiero en NTSL.'],
  ['NTSL, Delphi, análise de logs, Jira, Zendesk', 'NTSL, Delphi, log analysis, Jira, Zendesk', 'NTSL, Delphi, análisis de logs, Jira, Zendesk'],

  // projetos
  ['O que eu ando construindo', "What I've been building", 'Lo que estoy construyendo'],
  ['Meu TCC: um provador virtual. Você escolhe uma foto sua e a de uma peça, e a IA mostra a roupa em você. Fiz o app e a API, que confere o login, valida as fotos e fala com o modelo. Nenhuma foto fica salva.', 'My final degree project: a virtual fitting room. You choose a photo of yourself and one of a garment, and the AI shows it on you. I built the app and the API, which checks the login, validates the photos and talks to the model. No photo is stored.', 'Mi proyecto final de carrera: un probador virtual. Eliges una foto tuya y la de una prenda, y la IA te muestra con ella puesta. Hice la app y la API, que verifica el login, valida las fotos y habla con el modelo. Ninguna foto queda guardada.'],
  ['Este portfólio', 'This portfolio', 'Este portafolio'],
  ['HTML, CSS e um pouquinho de JavaScript.', 'HTML, CSS and a little bit of JavaScript.', 'HTML, CSS y un poquito de JavaScript.'],

  // formação
  ['Formação e certificações', 'Education and certifications', 'Formación y certificaciones'],
  ['O que eu estudei', "What I've studied", 'Lo que estudié'],
  ['Análise e Desenvolvimento de Sistemas', 'Systems Analysis and Development', 'Análisis y Desarrollo de Sistemas'],
  ['Robótica com Arduino', 'Robotics with Arduino', 'Robótica con Arduino'],

  // contato e rodapé
  ['Vamos conversar?', "Let's talk?", '¿Hablamos?'],
  ['E-mail', 'Email', 'Correo'],
  ['Feito por Victor Fiuza', 'Made by Victor Fiuza', 'Hecho por Victor Fiuza'],
  [', com IA', ', with AI', ', con IA'],

  /* ---------- daqui para baixo, só a versão com IA ---------- */
  ['Eu sou o', "I'm", 'Soy'],
  ['Trabalho como', 'I work', 'Trabajo como'],
  ['O da foto sou eu, criança, na capa de um dos meus álbuns favoritos: Hotel Diablo, do Machine Gun Kelly.', "That's me in the photo, as a kid, on the cover of one of my favorite albums: Hotel Diablo, by Machine Gun Kelly.", 'El de la foto soy yo, de niño, en la portada de uno de mis álbumes favoritos: Hotel Diablo, de Machine Gun Kelly.'],

  // Minecraft
  ['Antes do primeiro emprego', 'Before the first job', 'Antes del primer empleo'],
  ['Tudo começou no Minecraft.', 'It all started with Minecraft.', 'Todo empezó en Minecraft.'],
  ['Subir o servidor', 'Start the server', 'Iniciar el servidor'],
  ['Reiniciar o servidor', 'Restart the server', 'Reiniciar el servidor'],
  ['Console do servidor', 'Server console', 'Consola del servidor'],
  ['Clique no mundo para colocar blocos.', 'Click on the world to place blocks.', 'Haz clic en el mundo para colocar bloques.'],
  ['Iniciando o servidor...', 'Starting the server...', 'Iniciando el servidor...'],
  ['Carregando os mods... ok', 'Loading mods... ok', 'Cargando los mods... ok'],
  ['Preparando o mundo...', 'Preparing the world...', 'Preparando el mundo...'],
  ['Porta 25565 aberta', 'Port 25565 open', 'Puerto 25565 abierto'],
  ['entrou no jogo', 'joined the game', 'entró al juego'],
  ['amigo_1', 'friend_1', 'amigo_1'],
  ['amigo_2', 'friend_2', 'amigo_2'],

  // rede de serviços
  ['Com o que eu trabalho', 'What I work with', 'Con qué trabajo'],
  ['Da tela ao banco de dados, passando por muitos microsserviços.', 'From the screen to the database, through lots of microservices.', 'De la pantalla a la base de datos, pasando por muchos microservicios.'],
  ['Interface', 'Interface', 'Interfaz'],
  ['APIs e serviços', 'APIs and services', 'APIs y servicios'],
  ['Dados', 'Data', 'Datos'],
  ['Nuvem', 'Cloud', 'Nube'],
  ['O que a pessoa vê, clica e espera que responda.', 'What people see, click and expect to respond.', 'Lo que la persona ve, toca y espera que responda.'],
  ['As regras, as integrações e um gateway de IA em Python.', 'The rules, the integrations and an AI gateway in Python.', 'Las reglas, las integraciones y un gateway de IA en Python.'],
  ['E Data Lake, Azure Storage e um pouco de MongoDB.', 'Plus Data Lake, Azure Storage and a bit of MongoDB.', 'Y Data Lake, Azure Storage y un poco de MongoDB.'],
  ['A base que mantém o resto de pé.', 'The foundation that keeps everything else standing.', 'La base que mantiene en pie todo lo demás.'],
  ['Antes: Blazor e rotinas em Python na Sentinela, NTSL e Delphi na Nelogica.', 'Before: Blazor and Python routines at Sentinela, NTSL and Delphi at Nelogica.', 'Antes: Blazor y rutinas en Python en Sentinela, NTSL y Delphi en Nelogica.'],
  ['Derrubar um serviço', 'Take a service down', 'Tumbar un servicio'],
  ['Clique em qualquer ponto da rede e ele cai.', 'Click any dot in the network and it goes down.', 'Haz clic en cualquier punto de la red y se cae.'],
  ['Caiu um. Os vizinhos já acharam outro caminho.', 'One went down. Its neighbors already found another path.', 'Se cayó uno. Los vecinos ya encontraron otro camino.'],
  ['Voltou. Ninguém nem percebeu.', "It's back. Nobody even noticed.", 'Volvió. Nadie se dio cuenta.'],

  // histórias dos empregos
  ['Passo', 'Step', 'Paso'],
  ['Exemplo: trocar de plataforma sem parar', 'Example: changing platforms, live', 'Ejemplo: cambiar de plataforma sin parar'],
  ['Todas as mensagens usam a plataforma antiga.', 'Every message uses the old platform.', 'Todos los mensajes usan la plataforma antigua.'],
  ['A nova entra ao lado e começa com pouco.', 'The new one joins alongside and starts small.', 'La nueva entra al lado y empieza con poco.'],
  ['O tráfego muda aos poucos, com tudo no ar.', 'Traffic moves gradually, with everything online.', 'El tráfico cambia de a poco, con todo en línea.'],
  ['Pronto: a antiga já pode ser desligada.', 'Done: the old one can be switched off.', 'Listo: la antigua ya se puede apagar.'],
  ['Mensagens saindo de três aplicações e chegando à plataforma antiga ou à nova', 'Messages leaving three applications and reaching the old or the new platform', 'Mensajes que salen de tres aplicaciones y llegan a la plataforma antigua o a la nueva'],
  ['Tráfego na nova', 'Traffic on the new one', 'Tráfico en la nueva'],
  ['Integração', 'Integration', 'Integración'],
  ['Nova', 'New', 'Nueva'],
  ['Antiga', 'Old', 'Antigua'],
  ['Site', 'Site', 'Sitio'],
  ['Exemplo: testar antes que alguém ataque', 'Example: testing before someone attacks', 'Ejemplo: probar antes de que alguien ataque'],
  ['Você abre o seu pedido. Tudo normal.', 'You open your order. All good.', 'Abres tu pedido. Todo normal.'],
  ['O teste troca só o número do endereço.', 'The test changes only the number in the address.', 'La prueba cambia solo el número de la dirección.'],
  ['Apareceu o pedido da Carla. É uma falha.', "Carla's order showed up. That's a flaw.", 'Apareció el pedido de Carla. Es una falla.'],
  ['Agora a API confere quem está pedindo.', 'Now the API checks who is asking.', 'Ahora la API verifica quién lo pide.'],
  ['loja.exemplo/pedidos/', 'shop.example/orders/', 'tienda.ejemplo/pedidos/'],
  ['Pedido', 'Order', 'Pedido'],
  ['Pedido anterior', 'Previous order', 'Pedido anterior'],
  ['Próximo pedido', 'Next order', 'Pedido siguiente'],
  ['Conferir o dono', 'Check the owner', 'Verificar el dueño'],
  ['Você', 'You', 'Tú'],
  ['Fone de ouvido', 'Headphones', 'Auriculares'],
  ['Teclado mecânico', 'Mechanical keyboard', 'Teclado mecánico'],
  ['Placa de vídeo', 'Graphics card', 'Tarjeta gráfica'],
  ['Controle de PS5', 'PS5 controller', 'Control de PS5'],
  ['R$ 2.400', 'R$ 2,400', 'R$ 2.400'],
  ['Acesso negado', 'Access denied', 'Acceso denegado'],
  ['Este pedido não é seu.', 'This order is not yours.', 'Este pedido no es tuyo.'],
  ['Seu pedido', 'Your order', 'Tu pedido'],
  ['Pedido de {}', "{}'s order", 'Pedido de {}'],
  ['403: a API barrou', '403: blocked by the API', '403: la API lo bloqueó'],
  ['200: é o dono', "200: it's the owner", '200: es el dueño'],
  ['200: vazou dado de outra pessoa', "200: someone else's data leaked", '200: se filtraron datos de otra persona'],
  ['E se eu trocar?', 'What if I change it?', '¿Y si lo cambio?'],
  ['O 41 virou 42. O que a API responde?', '41 became 42. What does the API say?', 'El 41 pasó a 42. ¿Qué responde la API?'],
  ['Testando', 'Testing', 'Probando'],
  ['Exemplo: do aviso até a causa', 'Example: from the alert to the cause', 'Ejemplo: del aviso a la causa'],
  ['Chega o aviso: tem um preço estranho.', "An alert comes in: there's an odd price.", 'Llega el aviso: hay un precio extraño.'],
  ['Cada preço deixou um rastro nos logs.', 'Every price left a trace in the logs.', 'Cada precio dejó un rastro en los logs.'],
  ['Às 10:07, dois dígitos chegaram trocados.', 'At 10:07, two digits arrived swapped.', 'A las 10:07, dos dígitos llegaron invertidos.'],
  ['Com a causa em mãos, dá para corrigir.', 'With the cause in hand, it can be fixed.', 'Con la causa en mano, se puede corregir.'],
  ['Esse está normal. Procure o que destoa.', "That one's fine. Look for the one that stands out.", 'Ese está normal. Busca el que desentona.'],
  ['Cada candle tem a sua linha no log. Toque em um para ver o par.', 'Each candle has its own line in the log. Tap one to see the pair.', 'Cada vela tiene su línea en el log. Toca una para ver el par.'],
  ['Ache o preço estranho e toque nele.', 'Find the odd price and tap it.', 'Encuentra el precio extraño y tócalo.'],

  // camiseta
  ['Camiseta em 3D: arraste para girar, clique para trocar a estampa', '3D T-shirt: drag to spin, click to change the pattern', 'Camiseta en 3D: arrastra para girar, haz clic para cambiar el estampado'],
  ['Arraste a camiseta. Clique para trocar a estampa.', 'Drag the T-shirt. Click to change the pattern.', 'Arrastra la camiseta. Haz clic para cambiar el estampado.'],

  // brinquedos da formação
  ['O TCC foi o VestAI, aquele da camiseta. Clique no capelo, ele já esperou bastante por isso.', 'The final project was VestAI, the one with the T-shirt. Click the cap, it has waited long enough for this.', 'El proyecto final fue VestAI, el de la camiseta. Haz clic en el birrete, ya esperó bastante para esto.'],
  ['Jogar o capelo para cima', 'Toss the cap in the air', 'Lanzar el birrete al aire'],
  ['Um modelo pode decorar em vez de aprender. Aumente a complexidade e olhe o erro com dados que ele nunca viu.', 'A model can memorize instead of learning. Raise the complexity and watch the error on data it has never seen.', 'Un modelo puede memorizar en vez de aprender. Aumenta la complejidad y mira el error con datos que nunca vio.'],
  ['Complexidade do modelo', 'Model complexity', 'Complejidad del modelo'],
  ['Treinar com mais dados', 'Train with more data', 'Entrenar con más datos'],
  ['Voltar a poucos dados', 'Back to little data', 'Volver a pocos datos'],
  ['Curva do modelo passando pelos pontos de treino e pelos dados novos', 'Model curve passing through the training points and the new data', 'Curva del modelo pasando por los puntos de entrenamiento y los datos nuevos'],
  ['Erro no treino', 'Training error', 'Error de entrenamiento'],
  ['Erro com dados novos', 'Error on new data', 'Error con datos nuevos'],
  ['Underfitting: nem aprendeu.', "Underfitting: it didn't even learn.", 'Underfitting: ni siquiera aprendió.'],
  ['No ponto: aprendeu o padrão.', 'Just right: it learned the pattern.', 'En su punto: aprendió el patrón.'],
  ['Com mais dados, decorar ficou difícil.', 'With more data, memorizing got hard.', 'Con más datos, memorizar se volvió difícil.'],
  ['Overfitting: decorou o treino.', 'Overfitting: it memorized the training set.', 'Overfitting: memorizó el entrenamiento.'],
  ['Classe, objeto e método, com um exemplo que se comporta como o original. Dica: ele não programa sem café.', "Class, object and method, with an example that behaves like the original. Hint: he doesn't code without coffee.", 'Clase, objeto y método, con un ejemplo que se comporta como el original. Pista: no programa sin café.'],
  ['victor.TomarCafe()', 'victor.DrinkCoffee()', 'victor.TomarCafe()'],
  ['victor.Codar()', 'victor.Code()', 'victor.Programar()'],
  ['victor.AbrirOPc()', 'victor.OpenThePc()', 'victor.AbrirLaPc()'],
  ['// clique em um método', '// click a method', '// haz clic en un método'],
  ['cafés: ', 'coffees: ', 'cafés: '],
  [' // tremendo', ' // shaking', ' // temblando'],
  ['compilou de primeira. suspeito.', 'compiled on the first try. suspicious.', 'compiló a la primera. sospechoso.'],
  ['throw new SemCafeException();', 'throw new NoCoffeeException();', 'throw new SinCafeException();'],
  ['aberto, sem necessidade', 'opened, for no reason', 'abierta, sin necesidad'],
  ['fechado. sobrou um parafuso.', 'closed. one screw left over.', 'cerrada. sobró un tornillo.'],
  ['Esta é a cifra de César: bonita, antiga e fácil de quebrar. Mude a chave e veja. Só não use na sua senha.', "This is the Caesar cipher: beautiful, ancient and easy to break. Change the key and see. Just don't use it for your password.", 'Este es el cifrado César: bonito, antiguo y fácil de romper. Cambia la clave y mira. Eso sí, no lo uses en tu contraseña.'],
  ['Mensagem', 'Message', 'Mensaje'],
  ['Chave', 'Key', 'Clave'],
  ['Todo mundo começa piscando um LED. Aperte o botão da placa: o meu pisca VICTOR em código Morse.', 'Everyone starts by blinking an LED. Press the button on the board: mine blinks VICTOR in Morse code.', 'Todos empiezan haciendo parpadear un LED. Aprieta el botón de la placa: el mío dice VICTOR en código Morse.'],
  ['Ligar o LED da placa', "Turn on the board's LED", 'Encender el LED de la placa'],

  // volante
  ['Volante: use as setas para dirigir', 'Steering wheel: use the arrow keys to drive', 'Volante: usa las flechas para conducir'],
  ['Fora do código', 'Outside of code', 'Fuera del código'],
  ['Jogo de tudo, e corrida é no volante.', 'I play everything, and I race with a wheel.', 'Juego de todo, y las carreras son con volante.'],
  ['Também toco guitarra e violão, uso impressora 3D e mexo com hardware.', 'I also play electric and acoustic guitar, use a 3D printer and tinker with hardware.', 'También toco la guitarra eléctrica y la acústica, uso una impresora 3D y trasteo con hardware.'],
  ['Passe o mouse ou o dedo de lado para dirigir.', 'Move the mouse or your finger sideways to drive.', 'Mueve el mouse o el dedo hacia los lados para conducir.'],
  [', na grama', ', on the grass', ', en el pasto'],

  // a mensagem que se escreve clicando
  ['Oi, Victor! Sou', "Hi, Victor! I'm", '¡Hola, Victor! Soy'],
  ['e queria falar sobre', "and I'd like to talk about", 'y quería hablar sobre'],
  ['. Podemos conversar', '. Can we talk', '. ¿Podemos hablar'],
  ['do RH', 'from HR', 'de RR. HH.'],
  ['dev também', 'a dev too', 'dev también'],
  ['da liderança técnica', 'a tech lead', 'líder técnico'],
  ['só uma pessoa curiosa', 'just a curious person', 'solo una persona curiosa'],
  ['uma vaga', 'a job opening', 'una vacante'],
  ['um projeto', 'a project', 'un proyecto'],
  ['o VestAI', 'VestAI', 'VestAI'],
  ['esta semana', 'this week', 'esta semana'],
  ['hoje', 'today', 'hoy'],
  ['na semana que vem', 'next week', 'la próxima semana'],
  ['quando der', 'whenever you can', 'cuando puedas'],
  [', clique para trocar', ', click to change', ', haz clic para cambiar'],
  ['Vi seu portfólio', 'I saw your portfolio', 'Vi tu portafolio'],
  ['Abrir no e-mail', 'Open in email', 'Abrir en el correo'],
  ['Copiar mensagem', 'Copy message', 'Copiar mensaje'],
  ['Clique nas palavras em roxo para montar a sua.', 'Click the purple words to write your own.', 'Haz clic en las palabras en morado para armar el tuyo.'],
  ['Copiada! É só colar no e-mail ou no LinkedIn.', 'Copied! Just paste it in an email or on LinkedIn.', '¡Copiado! Solo pégalo en el correo o en LinkedIn.'],
  ['Não deu para copiar daqui. Meu e-mail: victorfiuza@icloud.com', "Couldn't copy from here. My email: victorfiuza@icloud.com", 'No se pudo copiar desde aquí. Mi correo: victorfiuza@icloud.com'],

  // fim
  ['Foi isso!', "That's it!", '¡Eso fue todo!'],
  ['A base é do primeiro site que eu fiz, em 2022, inspirado no site do baterista Travis Barker. A versão original foi feita antes da IA, e esta, com IA. As ideias e as escolhas são minhas nas duas.', "It's based on the first website I made, in 2022, inspired by drummer Travis Barker's. The original version was made before AI, and this one with AI. The ideas and the choices are mine in both.", 'La base es del primer sitio que hice, en 2022, inspirado en el del baterista Travis Barker. La versión original se hizo antes de la IA, y esta, con IA. Las ideas y las decisiones son mías en las dos.'],
];

// qual idioma: o do endereço (?lang=en), o que a pessoa já escolheu ou o do navegador
const idioma = (() => {
  const vale = l => ['pt', 'en', 'es'].find(i => i === String(l || '').slice(0, 2).toLowerCase());
  let salvo;
  try { salvo = localStorage.getItem('idioma'); } catch {}
  return vale(new URLSearchParams(location.search).get('lang')) || vale(salvo) || vale(navigator.language) || 'en';
})();
document.documentElement.lang = idioma === 'pt' ? 'pt-br' : idioma;

const coluna = ['pt', 'en', 'es'].indexOf(idioma);
const traducoes = new Map(textos.map(t => [t[0], t[coluna]]));
// T('texto em português') devolve o texto no idioma da página
const T = texto => traducoes.get(texto) ?? texto;

// troca os textos que já estão na página
function traduzir(raiz) {
  if (!coluna) return;
  const troca = t => { const limpo = t.trim().replace(/\s+/g, ' '); return traducoes.has(limpo) ? t.match(/^\s*/)[0] + traducoes.get(limpo) + t.match(/\s*$/)[0] : t; };
  const passeio = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  while (passeio.nextNode()) { const n = passeio.currentNode, novo = troca(n.data); if (novo !== n.data) n.data = novo; }
  for (const e of raiz.querySelectorAll('[aria-label], [alt], meta[name=description]'))
    for (const a of ['aria-label', 'alt', 'content']) if (e.hasAttribute(a)) e.setAttribute(a, troca(e.getAttribute(a)));
}

// marca o idioma atual e, na troca, continua na mesma seção
function ligarIdiomas() {
  document.querySelectorAll('.idiomas a').forEach(a => {
    if (a.lang === idioma) a.setAttribute('aria-current', 'true');
    a.addEventListener('click', e => {
      e.preventDefault();
      try { localStorage.setItem('idioma', a.lang); } catch {}
      const secao = [...document.querySelectorAll('section')].filter(s => s.getBoundingClientRect().top < innerHeight * .45).pop();
      location.href = location.pathname + '?lang=' + a.lang + (secao && secao.id !== 'home' ? '#' + secao.id : '');
    });
  });
}
