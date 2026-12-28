# Portfolio do Leo

Um boneco 3D do Leo começa em Amarante e cai de andar em andar: cada projeto é um cenário.

    npm install
    npm run dev
    npm run build    # gera dist/, com caminhos relativos

| Ficheiro | O que tem |
|---|---|
| `src/conteudo.ts` | Textos, links, percurso e ferramentas |
| `src/estado.ts` | Áreas do 4ALL Care, estados do sprint e notas: ligam os botões ao cenário |
| `src/cena/Leo.tsx` | O boneco: cara, cabelo fio a fio, roupa e esqueleto |
| `src/cena/poses.ts` | O que ele faz em cada andar |
| `src/cena/Amarante.tsx` | O miradouro, de dia e de noite |
| `src/cena/Andares.tsx` | Ginásio, portas, pista, parede de notas e fábrica |
| `src/cena/Palco.tsx` | Câmara, luz de cada andar e descida |
| `src/cena/relevo.json` | Relevo do rosto, medido na foto |

Cores da roupa, pele e cabelo: primeiras linhas de `Leo.tsx`.

A cena é carregada à parte, só desenha os andares à vista e baixa a resolução se o dispositivo não acompanhar.
Com `prefers-reduced-motion`, não há quedas nem animações contínuas.
