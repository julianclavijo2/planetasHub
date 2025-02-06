import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AllData, Body } from '../../shared/models/alldata.model';

// import { Planet } from '../../shared/models/planet.model';

@Injectable({ providedIn: 'root' })
export class PlanetService {
  private apiUrl = 'https://api.le-systeme-solaire.net/rest/bodies/';

  constructor(private http: HttpClient) {
    ;
  }

  getPlanets(): Observable<any> {

    return this.http.get<AllData>(this.apiUrl).pipe(
      map(response => response.bodies.filter(planet => planet.isPlanet)),
      map(planets => planets.map((planet, index) => this.transformPlanet(planet, index)))
    );

  }

  transformPlanet(planet: any, index: number): any {
    let datatoChange = [
      {
        id: "1",
        spanishName: "Urano",
        description: "Urano es el séptimo planeta desde el Sol y el tercero más grande del sistema solar. Es un gigante de hielo, lo que significa que está compuesto principalmente de agua, metano y amoníaco.",
        img: "Urano.png"
      },
      {
        id: "2",
        spanishName: "Neptuno",
        description: "Neptuno es el octavo planeta en distancia desde el Sol y el más lejano de los gigantes de hielo en nuestro sistema solar. Tiene una atmósfera compuesta principalmente de hidrógeno, helio y metano",
        img: "Neptuno.png"
      },
      {
        id: "3",
        spanishName: "Jupiter",
        description: "Júpiter es el quinto planeta desde el Sol y el más grande de nuestro sistema solar. Tiene un diámetro de aproximadamente 139,820 kilómetros, lo que lo convierte en un gigante gaseoso.",
        img: "Jupiter.png"
      },
      {
        id: "4",
        spanishName: "Marte",
        description: "Marte es el cuarto planeta desde el Sol y es conocido como el planeta rojo debido a su color característico, que proviene del óxido de hierro (óxido de hierro) en su superficie.",
        img: "Marte.png"
      },
      {
        id: "5",
        spanishName: "Mercurio",
        description: "Mercurio es el planeta más cercano al Sol en nuestro sistema solar. Es un mundo pequeño y rocoso con un diámetro de aproximadamente 4,880 kilómetros.",
        img: "Mercurio.png"
      },
      {
        id: "6",
        spanishName: "Saturno",
        description: "Saturno es el sexto planeta desde el Sol y es famoso por sus impresionantes anillos. Es un gigante gaseoso con un diámetro de aproximadamente 116,460 kilómetros.",
        img: "Saturno.png"
      },
      {
        id: "7",
        spanishName: "Tierra",
        description: "La Tierra es el tercer planeta desde el Sol y es nuestro hogar. Tiene un diámetro de aproximadamente 12,742 kilómetros y es el único planeta conocido que alberga vida.",
        img: "Tierra.png"
      },
      {
        id: "8",
        spanishName: "Venus",
        description: "Venus es el segundo planeta desde el Sol y es conocido como el planeta hermano de la Tierra debido a su tamaño y composición similares",
        img: "Venus.png"
      },
    ]


    return {
      id: planet.id,
      name: datatoChange[index].spanishName,
      isPlanet: planet.isPlanet,
      description: datatoChange[index].description,
      img: datatoChange[index].img
    };
  }


  getPlanetById(id: string): Observable<Body> {
    return this.http.get<Body>(`${this.apiUrl}${id}`).pipe(
      map(planet => this.transformPlanetdetail(planet))
    );
  }

  transformPlanetdetail(planet: Body): any {

    const planetTranslations: { [key: string]: string } = {
      Mercure: 'Mercurio',
      Vénus: 'Venus',
      Earth: 'Tierra',
      Mars: 'Marte',
      Jupiter: 'Jupiter',
      Saturn: 'Saturno',
      Uranus: 'Urano',
      Neptune: 'Neptuno',
    
    };


    return {
      id: planet.id,
      name: planet.englishName,
      spanishName: planetTranslations[planet.name] || planet.name,
      year: `1 año en ${planet.name} son tan solo ${planet.sideralOrbit} en la tierra`,
      temp: `Su temperatura es de ${planet.avgTemp} grados centigrados.`,
      day: `1 dia en ${planet.name} son ${planet.sideralRotation} horas en la tierra.`,
      gravity: `Su gravedad es de ${planet.gravity} m/s²`,
    };
  }


}