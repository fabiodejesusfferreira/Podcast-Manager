import fs from "fs"; // File system
import path from "path"; // Processo node path
import { PodcastModel } from "../models/podcast-model"; // Interface: modelo para adequar o objeto as propriedades corretamente. Exclusivo do TypeScript
import { Unicode } from "../utils/unicode";

const pathData = path.join(__dirname, "../repositories/podcasts.json"); // Pega o caminho para os dados em json

export const repositoryPodcast = async (podcastName?: string): Promise<PodcastModel[]> => {
  const rawdata = fs.readFileSync(pathData, Unicode.UTF_8); // Lê o arquivo Json
  let jsonFile = JSON.parse(rawdata); // Transforma a string em objeto

  if(podcastName) {
    jsonFile = jsonFile.filter((podcast: PodcastModel) => podcast.podcast === podcastName) // Filtra os dados pelo nome do episódio
  };

  return jsonFile;
};