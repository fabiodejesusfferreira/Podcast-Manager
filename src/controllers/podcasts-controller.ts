// Controller: responsável por chamar os services e retornar os dados
import { IncomingMessage, ServerResponse } from "http";
import { serviceListEpisodes } from "../services/list-episodes-service";
import { serviceFilterEpisodes } from "../services/filter-episodes-service";
import { ContentType } from "../utils/content-type";
import { PodcastTransferModel } from "../models/podcast-transfer-model";

const defaultContentType = { "Content-Type": ContentType.JSON };

// Função para acessar o service de listar episódios
export const getListEpisodes = async (
  req: IncomingMessage,
  res: ServerResponse
) => {
  const content: PodcastTransferModel = await serviceListEpisodes(); // Importação da listagem de episódios

  res.writeHead(content.statusCode, defaultContentType); // Header
  res.write(JSON.stringify(content.body));
  res.end(); // Content
};

// Função para importar os episódios
export const getFilterEpisodes = async (
  req: IncomingMessage,
  res: ServerResponse
) => {
  // http://localhost:3333/api/episode?p=flow
  const content: PodcastTransferModel = await serviceFilterEpisodes(req.url); // importação da filtragem de episódios

  res.writeHead(content.statusCode, defaultContentType); // Header
  res.write(JSON.stringify(content.body));
  res.end(); // Content
};
