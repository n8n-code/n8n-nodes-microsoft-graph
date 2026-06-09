import type { INodeProperties } from 'n8n-workflow';

export const securityActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					]
				}
			},
			"options": [
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Custodians Apply Hold",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Custodians Apply Hold",
					"action": "Invoke action applyHold",
					"description": "Invoke action applyHold",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/custodians/microsoft.graph.security.applyHold"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Custodians Remove Hold",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Custodians Remove Hold",
					"action": "Invoke action removeHold",
					"description": "Invoke action removeHold",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/custodians/microsoft.graph.security.removeHold"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Activate",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Activate",
					"action": "Invoke action activate",
					"description": "Activate a custodian that has been released from a case to make them part of the case again. For details, see Manage custodians in an eDiscovery (Premium) case.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/custodians/{{$parameter[\"ediscoveryCustodian-id\"]}}/microsoft.graph.security.activate"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Apply Hold",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Apply Hold",
					"action": "Invoke action applyHold",
					"description": "Start the process of applying hold on eDiscovery custodians. After the operation is created, you can get the status by retrieving the `Location` parameter from the response headers. The location provides a URL that will return an eDiscoveryHoldOperation object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/custodians/{{$parameter[\"ediscoveryCustodian-id\"]}}/microsoft.graph.security.applyHold"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Release",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Release",
					"action": "Invoke action release",
					"description": "Release a custodian from a case. For details, see Release a custodian from a case.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/custodians/{{$parameter[\"ediscoveryCustodian-id\"]}}/microsoft.graph.security.release"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Remove Hold",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Remove Hold",
					"action": "Invoke action removeHold",
					"description": "Start the process of removing hold from eDiscovery custodians. After the operation is created, you can get the status by retrieving the `Location` parameter from the response headers. The location provides a URL that will return an eDiscoveryHoldOperation object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/custodians/{{$parameter[\"ediscoveryCustodian-id\"]}}/microsoft.graph.security.removeHold"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Update Index",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Update Index",
					"action": "Invoke action updateIndex",
					"description": "Trigger an indexOperation to make a custodian and associated sources searchable.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/custodians/{{$parameter[\"ediscoveryCustodian-id\"]}}/microsoft.graph.security.updateIndex"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Close",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Close",
					"action": "Invoke action close",
					"description": "Close an eDiscovery case. For details, see Close a case.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/microsoft.graph.security.close"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Reopen",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Reopen",
					"action": "Invoke action reopen",
					"description": "Reopen an eDiscovery case that was closed. For details, see Reopen a closed case.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/microsoft.graph.security.reopen"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Apply Hold",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Apply Hold",
					"action": "Invoke action applyHold",
					"description": "Invoke action applyHold",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/noncustodialDataSources/microsoft.graph.security.applyHold"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Remove Hold",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Remove Hold",
					"action": "Invoke action removeHold",
					"description": "Invoke action removeHold",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/noncustodialDataSources/microsoft.graph.security.removeHold"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Apply Hold",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Apply Hold",
					"action": "Invoke action applyHold",
					"description": "Start the process of applying hold on eDiscovery non-custodial data sources. After the operation is created, you can get the status by retrieving the `Location` parameter from the response headers. The location provides a URL that will return an eDiscoveryHoldOperation object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/noncustodialDataSources/{{$parameter[\"ediscoveryNoncustodialDataSource-id\"]}}/microsoft.graph.security.applyHold"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Release",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Release",
					"action": "Invoke action release",
					"description": "Release the non-custodial data source from the case.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/noncustodialDataSources/{{$parameter[\"ediscoveryNoncustodialDataSource-id\"]}}/microsoft.graph.security.release"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Remove Hold",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Remove Hold",
					"action": "Invoke action removeHold",
					"description": "Start the process of removing hold from eDiscovery non-custodial data sources. After the operation is created, you can get the status by retrieving the `Location` parameter from the response headers. The location provides a URL that will return an eDiscoveryHoldOperation object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/noncustodialDataSources/{{$parameter[\"ediscoveryNoncustodialDataSource-id\"]}}/microsoft.graph.security.removeHold"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Update Index",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Update Index",
					"action": "Invoke action updateIndex",
					"description": "Trigger an indexOperation to make a non-custodial data source and its associated data source searchable.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/noncustodialDataSources/{{$parameter[\"ediscoveryNoncustodialDataSource-id\"]}}/microsoft.graph.security.updateIndex"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Review Sets Ediscovery Review Set Add To Review Set",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Review Sets Ediscovery Review Set Add To Review Set",
					"action": "Invoke action addToReviewSet",
					"description": "Start the process of adding a collection from Microsoft 365 services to a review set. After the operation is created, you can get the status of the operation by retrieving the `Location` parameter from the response headers. The location provides a URL that will return a Add to review set operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/reviewSets/{{$parameter[\"ediscoveryReviewSet-id\"]}}/microsoft.graph.security.addToReviewSet"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Review Sets Ediscovery Review Set Queries Ediscovery Review Set Query Apply Tags",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Review Sets Ediscovery Review Set Queries Ediscovery Review Set Query Apply Tags",
					"action": "Invoke action applyTags",
					"description": "Apply tags to files in an eDiscovery review set. For details, see Tag documents in a review set in eDiscovery.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/reviewSets/{{$parameter[\"ediscoveryReviewSet-id\"]}}/queries/{{$parameter[\"ediscoveryReviewSetQuery-id\"]}}/microsoft.graph.security.applyTags"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Searches Ediscovery Search Estimate Statistics",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Searches Ediscovery Search Estimate Statistics",
					"action": "Invoke action estimateStatistics",
					"description": "Run an estimate of the number of emails and documents in the eDiscovery search. To learn more about searches in eDiscovery, see Collect data for a case in eDiscovery (Premium).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/searches/{{$parameter[\"ediscoverySearch-id\"]}}/microsoft.graph.security.estimateStatistics"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Searches Ediscovery Search Purge Data",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Searches Ediscovery Search Purge Data",
					"action": "Invoke action purgeData",
					"description": "Invoke action purgeData",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/searches/{{$parameter[\"ediscoverySearch-id\"]}}/microsoft.graph.security.purgeData"
						}
					}
				},
				{
					"name": "Security Cases Ediscovery Cases Ediscovery Case Settings Reset To Default",
					"value": "Security Cases Ediscovery Cases Ediscovery Case Settings Reset To Default",
					"action": "Invoke action resetToDefault",
					"description": "Reset a caseSettings object to the default values.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/cases/ediscoveryCases/{{$parameter[\"ediscoveryCase-id\"]}}/settings/microsoft.graph.security.resetToDefault"
						}
					}
				},
				{
					"name": "Security Run Hunting Query",
					"value": "Security Run Hunting Query",
					"action": "Invoke action runHuntingQuery",
					"description": "Invoke action runHuntingQuery",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/security/microsoft.graph.security.runHuntingQuery"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/microsoft.graph.security.applyHold",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Custodians Apply Hold"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Custodians Apply Hold"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/microsoft.graph.security.removeHold",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Custodians Remove Hold"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Custodians Remove Hold"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/microsoft.graph.security.activate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Activate"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/microsoft.graph.security.applyHold",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Apply Hold"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/microsoft.graph.security.release",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Release"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/microsoft.graph.security.removeHold",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Remove Hold"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/custodians/{ediscoveryCustodian-id}/microsoft.graph.security.updateIndex",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Custodians Ediscovery Custodian Update Index"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/microsoft.graph.security.close",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Close"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/microsoft.graph.security.reopen",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Reopen"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/microsoft.graph.security.applyHold",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Apply Hold"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Apply Hold"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/microsoft.graph.security.removeHold",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Remove Hold"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Remove Hold"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/microsoft.graph.security.applyHold",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Apply Hold"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/microsoft.graph.security.release",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Release"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/microsoft.graph.security.removeHold",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Remove Hold"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/noncustodialDataSources/{ediscoveryNoncustodialDataSource-id}/microsoft.graph.security.updateIndex",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Noncustodial Data Sources Ediscovery Noncustodial Data Source Update Index"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}/microsoft.graph.security.addToReviewSet",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Review Sets Ediscovery Review Set Add To Review Set"
					]
				}
			}
		},
		{
			"displayName": "Additional Data Options",
			"name": "additionalDataOptions",
			"type": "options",
			"default": "allVersions",
			"options": [
				{
					"name": "All Versions",
					"value": "allVersions"
				},
				{
					"name": "Linked Files",
					"value": "linkedFiles"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"routing": {
				"send": {
					"property": "additionalDataOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Review Sets Ediscovery Review Set Add To Review Set"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"type": "string",
			"default": {
				"createdBy": {
					"application": {},
					"device": {},
					"user": {}
				},
				"lastModifiedBy": {}
			},
			"routing": {
				"send": {
					"property": "search",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Review Sets Ediscovery Review Set Add To Review Set"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/reviewSets/{ediscoveryReviewSet-id}/queries/{ediscoveryReviewSetQuery-id}/microsoft.graph.security.applyTags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Review Sets Ediscovery Review Set Queries Ediscovery Review Set Query Apply Tags"
					]
				}
			}
		},
		{
			"displayName": "Tags To Add",
			"name": "tagsToAdd",
			"type": "json",
			"default": "[\n  {\n    \"@odata.type\": \"#microsoft.graph.security.ediscoveryReviewTag\",\n    \"createdBy\": {\n      \"application\": {},\n      \"device\": {},\n      \"user\": {}\n    },\n    \"childTags\": [\n      {}\n    ],\n    \"parent\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "tagsToAdd",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Review Sets Ediscovery Review Set Queries Ediscovery Review Set Query Apply Tags"
					]
				}
			}
		},
		{
			"displayName": "Tags To Remove",
			"name": "tagsToRemove",
			"type": "json",
			"default": "[\n  {\n    \"@odata.type\": \"#microsoft.graph.security.ediscoveryReviewTag\",\n    \"createdBy\": {\n      \"application\": {},\n      \"device\": {},\n      \"user\": {}\n    },\n    \"childTags\": [\n      {}\n    ],\n    \"parent\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "tagsToRemove",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Review Sets Ediscovery Review Set Queries Ediscovery Review Set Query Apply Tags"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/microsoft.graph.security.estimateStatistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Searches Ediscovery Search Estimate Statistics"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/searches/{ediscoverySearch-id}/microsoft.graph.security.purgeData",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Searches Ediscovery Search Purge Data"
					]
				}
			}
		},
		{
			"displayName": "Purge Areas",
			"name": "purgeAreas",
			"type": "options",
			"default": "mailboxes",
			"options": [
				{
					"name": "Mailboxes",
					"value": "mailboxes"
				},
				{
					"name": "Teams Messages",
					"value": "teamsMessages"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"routing": {
				"send": {
					"property": "purgeAreas",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Searches Ediscovery Search Purge Data"
					]
				}
			}
		},
		{
			"displayName": "Purge Type",
			"name": "purgeType",
			"type": "options",
			"default": "recoverable",
			"options": [
				{
					"name": "Recoverable",
					"value": "recoverable"
				},
				{
					"name": "Permanently Deleted",
					"value": "permanentlyDeleted"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"routing": {
				"send": {
					"property": "purgeType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Searches Ediscovery Search Purge Data"
					]
				}
			}
		},
		{
			"displayName": "POST /security/cases/ediscoveryCases/{ediscoveryCase-id}/settings/microsoft.graph.security.resetToDefault",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Cases Ediscovery Cases Ediscovery Case Settings Reset To Default"
					]
				}
			}
		},
		{
			"displayName": "POST /security/microsoft.graph.security.runHuntingQuery",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Run Hunting Query"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "query",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Security Actions"
					],
					"operation": [
						"Security Run Hunting Query"
					]
				}
			}
		},
];
