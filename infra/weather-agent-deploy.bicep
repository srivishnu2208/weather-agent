
param location string = resourceGroup().location
param staticAppName string = 'weatheragent-ui'
param functionAppName string = 'weatheragent-api'
param apiManagementName string = 'weatheragent-apim'
param appServicePlanName string = 'weatheragent-plan'
param storageName string = uniqueString(resourceGroup().id, 'storage')

resource storage 'Microsoft.Storage/storageAccounts@2022-09-01' = {
  name: storageName
  location: location
  sku: { name: 'Standard_LRS' }
  kind: 'StorageV2'
  properties: {}
}

resource plan 'Microsoft.Web/serverfarms@2022-03-01' = {
  name: appServicePlanName
  location: location
  sku: { name: 'Y1', tier: 'Dynamic' }
  kind: 'functionapp'
}

resource functionApp 'Microsoft.Web/sites@2022-03-01' = {
  name: functionAppName
  location: location
  kind: 'functionapp'
  identity: { type: 'SystemAssigned' }
  properties: {
    serverFarmId: plan.id
    siteConfig: {
      appSettings: [
        { name: 'FUNCTIONS_EXTENSION_VERSION', value: '~4' },
        { name: 'FUNCTIONS_WORKER_RUNTIME', value: 'node' }
      ]
    }
  }
  dependsOn: [storage, plan]
}

resource staticWeb 'Microsoft.Web/staticSites@2022-03-01' = {
  name: staticAppName
  location: location
  properties: {
    repositoryUrl: 'https://github.com/YOUR_GITHUB/weatheragent'
    branch: 'main'
    buildProperties: {
      appLocation: '/weather-agent-angular-app'
      apiLocation: '/langgraph-weather-agent-backend'
      outputLocation: 'dist/weather-agent-angular-app'
    }
  }
}
