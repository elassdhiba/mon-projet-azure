FROM mcr.microsoft.com/azure-functions/node:4-node22
ENV AzureWebJobsScriptRoot=/home/site/wwwroot
COPY api/package*.json /home/site/wwwroot/
RUN cd /home/site/wwwroot && npm install --omit=dev
COPY api/ /home/site/wwwroot/
COPY frontend/ /home/site/wwwroot/frontend/
EXPOSE 80
