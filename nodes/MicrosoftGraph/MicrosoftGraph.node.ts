import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { adminAdminDescription } from './resources/admin-admin';
import { adminServiceAnnouncementDescription } from './resources/admin-service-announcement';
import { adminFunctionsDescription } from './resources/admin-functions';
import { adminActionsDescription } from './resources/admin-actions';
import { agreementAcceptancesAgreementAcceptanceDescription } from './resources/agreement-acceptances-agreement-acceptance';
import { agreementsAgreementDescription } from './resources/agreements-agreement';
import { agreementsAgreementAcceptanceDescription } from './resources/agreements-agreement-acceptance';
import { agreementsAgreementFileDescription } from './resources/agreements-agreement-file';
import { agreementsAgreementFileLocalizationDescription } from './resources/agreements-agreement-file-localization';
import { appCatalogsAppCatalogsDescription } from './resources/app-catalogs-app-catalogs';
import { appCatalogsTeamsAppDescription } from './resources/app-catalogs-teams-app';
import { applicationsApplicationDescription } from './resources/applications-application';
import { applicationsDirectoryObjectDescription } from './resources/applications-directory-object';
import { applicationsExtensionPropertyDescription } from './resources/applications-extension-property';
import { applicationsFederatedIdentityCredentialDescription } from './resources/applications-federated-identity-credential';
import { applicationsHomeRealmDiscoveryPolicyDescription } from './resources/applications-home-realm-discovery-policy';
import { applicationsActionsDescription } from './resources/applications-actions';
import { directoryObjectAppRoleAssignmentDescription } from './resources/directory-object-app-role-assignment';
import { directoryObjectEndpointDescription } from './resources/directory-object-endpoint';
import { directoryObjectServicePrincipalDescription } from './resources/directory-object-service-principal';
import { directoryObjectUserDescription } from './resources/directory-object-user';
import { applicationsTokenIssuancePolicyDescription } from './resources/applications-token-issuance-policy';
import { applicationsTokenLifetimePolicyDescription } from './resources/applications-token-lifetime-policy';
import { applicationsFunctionsDescription } from './resources/applications-functions';
import { applicationTemplatesApplicationTemplateDescription } from './resources/application-templates-application-template';
import { applicationTemplatesActionsDescription } from './resources/application-templates-actions';
import { auditLogsAuditLogRootDescription } from './resources/audit-logs-audit-log-root';
import { auditLogsDirectoryAuditDescription } from './resources/audit-logs-directory-audit';
import { auditLogsProvisioningObjectSummaryDescription } from './resources/audit-logs-provisioning-object-summary';
import { auditLogsSignInDescription } from './resources/audit-logs-sign-in';
import { authenticationMethodConfigurationsAuthenticationMethodConfigurationDescription } from './resources/authentication-method-configurations-authentication-method-configuration';
import { authenticationMethodsPolicyAuthenticationMethodsPolicyDescription } from './resources/authentication-methods-policy-authentication-methods-policy';
import { authenticationMethodsPolicyAuthenticationMethodConfigurationDescription } from './resources/authentication-methods-policy-authentication-method-configuration';
import { brandingOrganizationalBrandingDescription } from './resources/branding-organizational-branding';
import { brandingOrganizationalBrandingLocalizationDescription } from './resources/branding-organizational-branding-localization';
import { certificateBasedAuthConfigurationCertificateBasedAuthConfigurationDescription } from './resources/certificate-based-auth-configuration-certificate-based-auth-configuration';
import { chatsChatDescription } from './resources/chats-chat';
import { chatsTeamsAppInstallationDescription } from './resources/chats-teams-app-installation';
import { chatsActionsDescription } from './resources/chats-actions';
import { chatsChatMessageInfoDescription } from './resources/chats-chat-message-info';
import { chatsConversationMemberDescription } from './resources/chats-conversation-member';
import { chatsChatMessageDescription } from './resources/chats-chat-message';
import { chatsFunctionsDescription } from './resources/chats-functions';
import { chatsPinnedChatMessageInfoDescription } from './resources/chats-pinned-chat-message-info';
import { chatsTeamsTabDescription } from './resources/chats-teams-tab';
import { communicationsCloudCommunicationsDescription } from './resources/communications-cloud-communications';
import { communicationsCallRecordDescription } from './resources/communications-call-record';
import { communicationsFunctionsDescription } from './resources/communications-functions';
import { communicationsCallDescription } from './resources/communications-call';
import { communicationsActionsDescription } from './resources/communications-actions';
import { communicationsOnlineMeetingDescription } from './resources/communications-online-meeting';
import { communicationsPresenceDescription } from './resources/communications-presence';
import { complianceComplianceDescription } from './resources/compliance-compliance';
import { connectionsExternalConnectionDescription } from './resources/connections-external-connection';
import { connectionsExternalGroupDescription } from './resources/connections-external-group';
import { connectionsExternalItemDescription } from './resources/connections-external-item';
import { connectionsConnectionOperationDescription } from './resources/connections-connection-operation';
import { connectionsSchemaDescription } from './resources/connections-schema';
import { contactsOrgContactDescription } from './resources/contacts-org-contact';
import { contactsDirectoryObjectDescription } from './resources/contacts-directory-object';
import { directoryObjectOrgContactDescription } from './resources/directory-object-org-contact';
import { directoryObjectApplicationDescription } from './resources/directory-object-application';
import { directoryObjectDeviceDescription } from './resources/directory-object-device';
import { directoryObjectGroupDescription } from './resources/directory-object-group';
import { contactsActionsDescription } from './resources/contacts-actions';
import { contactsFunctionsDescription } from './resources/contacts-functions';
import { contractsContractDescription } from './resources/contracts-contract';
import { contractsActionsDescription } from './resources/contracts-actions';
import { dataPolicyOperationsDataPolicyOperationDescription } from './resources/data-policy-operations-data-policy-operation';
import { deviceAppManagementDeviceAppManagementDescription } from './resources/device-app-management-device-app-management';
import { deviceAppManagementAndroidManagedAppProtectionDescription } from './resources/device-app-management-android-managed-app-protection';
import { deviceAppManagementDefaultManagedAppProtectionDescription } from './resources/device-app-management-default-managed-app-protection';
import { deviceAppManagementIosManagedAppProtectionDescription } from './resources/device-app-management-ios-managed-app-protection';
import { deviceAppManagementManagedAppPolicyDescription } from './resources/device-app-management-managed-app-policy';
import { deviceAppManagementActionsDescription } from './resources/device-app-management-actions';
import { deviceAppManagementManagedAppRegistrationDescription } from './resources/device-app-management-managed-app-registration';
import { deviceAppManagementFunctionsDescription } from './resources/device-app-management-functions';
import { deviceAppManagementManagedAppStatusDescription } from './resources/device-app-management-managed-app-status';
import { deviceAppManagementManagedEBookDescription } from './resources/device-app-management-managed-e-book';
import { deviceAppManagementMdmWindowsInformationProtectionPolicyDescription } from './resources/device-app-management-mdm-windows-information-protection-policy';
import { deviceAppManagementMobileAppCategoryDescription } from './resources/device-app-management-mobile-app-category';
import { deviceAppManagementManagedDeviceMobileAppConfigurationDescription } from './resources/device-app-management-managed-device-mobile-app-configuration';
import { deviceAppManagementMobileAppDescription } from './resources/device-app-management-mobile-app';
import { mobileAppManagedMobileLobAppDescription } from './resources/mobile-app-managed-mobile-lob-app';
import { mobileAppMobileLobAppDescription } from './resources/mobile-app-mobile-lob-app';
import { deviceAppManagementTargetedManagedAppConfigurationDescription } from './resources/device-app-management-targeted-managed-app-configuration';
import { deviceAppManagementVppTokenDescription } from './resources/device-app-management-vpp-token';
import { deviceAppManagementWindowsInformationProtectionPolicyDescription } from './resources/device-app-management-windows-information-protection-policy';
import { deviceManagementDeviceManagementDescription } from './resources/device-management-device-management';
import { deviceManagementApplePushNotificationCertificateDescription } from './resources/device-management-apple-push-notification-certificate';
import { deviceManagementFunctionsDescription } from './resources/device-management-functions';
import { deviceManagementAuditEventDescription } from './resources/device-management-audit-event';
import { deviceManagementComplianceManagementPartnerDescription } from './resources/device-management-compliance-management-partner';
import { deviceManagementOnPremisesConditionalAccessSettingsDescription } from './resources/device-management-on-premises-conditional-access-settings';
import { deviceManagementDetectedAppDescription } from './resources/device-management-detected-app';
import { deviceManagementDeviceCategoryDescription } from './resources/device-management-device-category';
import { deviceManagementDeviceCompliancePolicyDescription } from './resources/device-management-device-compliance-policy';
import { deviceManagementActionsDescription } from './resources/device-management-actions';
import { deviceManagementDeviceCompliancePolicyDeviceStateSummaryDescription } from './resources/device-management-device-compliance-policy-device-state-summary';
import { deviceManagementDeviceCompliancePolicySettingStateSummaryDescription } from './resources/device-management-device-compliance-policy-setting-state-summary';
import { deviceManagementDeviceConfigurationDeviceStateSummaryDescription } from './resources/device-management-device-configuration-device-state-summary';
import { deviceManagementDeviceConfigurationDescription } from './resources/device-management-device-configuration';
import { deviceManagementDeviceEnrollmentConfigurationDescription } from './resources/device-management-device-enrollment-configuration';
import { deviceManagementDeviceManagementPartnerDescription } from './resources/device-management-device-management-partner';
import { deviceManagementDeviceManagementExchangeConnectorDescription } from './resources/device-management-device-management-exchange-connector';
import { deviceManagementImportedWindowsAutopilotDeviceIdentityDescription } from './resources/device-management-imported-windows-autopilot-device-identity';
import { deviceManagementIosUpdateDeviceStatusDescription } from './resources/device-management-ios-update-device-status';
import { deviceManagementManagedDeviceOverviewDescription } from './resources/device-management-managed-device-overview';
import { deviceManagementManagedDeviceDescription } from './resources/device-management-managed-device';
import { deviceManagementMobileThreatDefenseConnectorDescription } from './resources/device-management-mobile-threat-defense-connector';
import { deviceManagementNotificationMessageTemplateDescription } from './resources/device-management-notification-message-template';
import { deviceManagementRemoteAssistancePartnerDescription } from './resources/device-management-remote-assistance-partner';
import { deviceManagementDeviceManagementReportsDescription } from './resources/device-management-device-management-reports';
import { deviceManagementResourceOperationDescription } from './resources/device-management-resource-operation';
import { deviceManagementDeviceAndAppManagementRoleAssignmentDescription } from './resources/device-management-device-and-app-management-role-assignment';
import { deviceManagementRoleDefinitionDescription } from './resources/device-management-role-definition';
import { deviceManagementSoftwareUpdateStatusSummaryDescription } from './resources/device-management-software-update-status-summary';
import { deviceManagementTelecomExpenseManagementPartnerDescription } from './resources/device-management-telecom-expense-management-partner';
import { deviceManagementTermsAndConditionsDescription } from './resources/device-management-terms-and-conditions';
import { deviceManagementDeviceManagementTroubleshootingEventDescription } from './resources/device-management-device-management-troubleshooting-event';
import { deviceManagementWindowsAutopilotDeviceIdentityDescription } from './resources/device-management-windows-autopilot-device-identity';
import { deviceManagementWindowsInformationProtectionAppLearningSummaryDescription } from './resources/device-management-windows-information-protection-app-learning-summary';
import { deviceManagementWindowsInformationProtectionNetworkLearningSummaryDescription } from './resources/device-management-windows-information-protection-network-learning-summary';
import { devicesDeviceDescription } from './resources/devices-device';
import { devicesExtensionDescription } from './resources/devices-extension';
import { devicesDirectoryObjectDescription } from './resources/devices-directory-object';
import { devicesActionsDescription } from './resources/devices-actions';
import { devicesFunctionsDescription } from './resources/devices-functions';
import { directoryDirectoryDescription } from './resources/directory-directory';
import { directoryAdministrativeUnitDescription } from './resources/directory-administrative-unit';
import { directoryFunctionsDescription } from './resources/directory-functions';
import { directoryDirectoryObjectDescription } from './resources/directory-directory-object';
import { directoryActionsDescription } from './resources/directory-actions';
import { directoryIdentityProviderBaseDescription } from './resources/directory-identity-provider-base';
import { directoryObjectsDirectoryObjectDescription } from './resources/directory-objects-directory-object';
import { directoryObjectsActionsDescription } from './resources/directory-objects-actions';
import { directoryRolesDirectoryRoleDescription } from './resources/directory-roles-directory-role';
import { directoryRolesDirectoryObjectDescription } from './resources/directory-roles-directory-object';
import { directoryRolesActionsDescription } from './resources/directory-roles-actions';
import { directoryRolesScopedRoleMembershipDescription } from './resources/directory-roles-scoped-role-membership';
import { directoryRolesFunctionsDescription } from './resources/directory-roles-functions';
import { directoryRoleTemplatesDirectoryRoleTemplateDescription } from './resources/directory-role-templates-directory-role-template';
import { directoryRoleTemplatesActionsDescription } from './resources/directory-role-templates-actions';
import { domainDnsRecordsDomainDnsRecordDescription } from './resources/domain-dns-records-domain-dns-record';
import { domainsDomainDescription } from './resources/domains-domain';
import { domainsDirectoryObjectDescription } from './resources/domains-directory-object';
import { domainsInternalDomainFederationDescription } from './resources/domains-internal-domain-federation';
import { domainsActionsDescription } from './resources/domains-actions';
import { domainsDomainDnsRecordDescription } from './resources/domains-domain-dns-record';
import { drivesDriveDescription } from './resources/drives-drive';
import { drivesDriveItemDescription } from './resources/drives-drive-item';
import { drivesActionsDescription } from './resources/drives-actions';
import { drivesFunctionsDescription } from './resources/drives-functions';
import { drivesListDescription } from './resources/drives-list';
import { educationEducationRootDescription } from './resources/education-education-root';
import { educationEducationClassDescription } from './resources/education-education-class';
import { educationFunctionsDescription } from './resources/education-functions';
import { educationActionsDescription } from './resources/education-actions';
import { educationEducationUserDescription } from './resources/education-education-user';
import { educationEducationSchoolDescription } from './resources/education-education-school';
import { externalExternalDescription } from './resources/external-external';
import { externalExternalConnectionDescription } from './resources/external-external-connection';
import { groupLifecyclePoliciesGroupLifecyclePolicyDescription } from './resources/group-lifecycle-policies-group-lifecycle-policy';
import { groupLifecyclePoliciesActionsDescription } from './resources/group-lifecycle-policies-actions';
import { groupsGroupDescription } from './resources/groups-group';
import { groupsDirectoryObjectDescription } from './resources/groups-directory-object';
import { groupsAppRoleAssignmentDescription } from './resources/groups-app-role-assignment';
import { groupsCalendarDescription } from './resources/groups-calendar';
import { groupsActionsDescription } from './resources/groups-actions';
import { groupsFunctionsDescription } from './resources/groups-functions';
import { groupsEventDescription } from './resources/groups-event';
import { groupsConversationDescription } from './resources/groups-conversation';
import { groupsDriveDescription } from './resources/groups-drive';
import { groupsExtensionDescription } from './resources/groups-extension';
import { groupsGroupLifecyclePolicyDescription } from './resources/groups-group-lifecycle-policy';
import { groupsOnenoteDescription } from './resources/groups-onenote';
import { groupsResourceSpecificPermissionGrantDescription } from './resources/groups-resource-specific-permission-grant';
import { groupsProfilePhotoDescription } from './resources/groups-profile-photo';
import { groupsPlannerGroupDescription } from './resources/groups-planner-group';
import { groupsGroupSettingDescription } from './resources/groups-group-setting';
import { groupsSiteDescription } from './resources/groups-site';
import { groupsTeamDescription } from './resources/groups-team';
import { groupsConversationThreadDescription } from './resources/groups-conversation-thread';
import { groupSettingsGroupSettingDescription } from './resources/group-settings-group-setting';
import { groupSettingTemplatesGroupSettingTemplateDescription } from './resources/group-setting-templates-group-setting-template';
import { groupSettingTemplatesActionsDescription } from './resources/group-setting-templates-actions';
import { identityIdentityContainerDescription } from './resources/identity-identity-container';
import { identityIdentityApiConnectorDescription } from './resources/identity-identity-api-connector';
import { identityActionsDescription } from './resources/identity-actions';
import { identityB2XIdentityUserFlowDescription } from './resources/identity-b-2-x-identity-user-flow';
import { identityFunctionsDescription } from './resources/identity-functions';
import { identityConditionalAccessRootDescription } from './resources/identity-conditional-access-root';
import { identityIdentityProviderBaseDescription } from './resources/identity-identity-provider-base';
import { identityIdentityUserFlowAttributeDescription } from './resources/identity-identity-user-flow-attribute';
import { identityGovernanceIdentityGovernanceDescription } from './resources/identity-governance-identity-governance';
import { identityGovernanceAccessReviewSetDescription } from './resources/identity-governance-access-review-set';
import { identityGovernanceFunctionsDescription } from './resources/identity-governance-functions';
import { identityGovernanceActionsDescription } from './resources/identity-governance-actions';
import { identityGovernanceAppConsentApprovalRouteDescription } from './resources/identity-governance-app-consent-approval-route';
import { identityGovernanceEntitlementManagementDescription } from './resources/identity-governance-entitlement-management';
import { identityGovernanceTermsOfUseContainerDescription } from './resources/identity-governance-terms-of-use-container';
import { identityProtectionIdentityProtectionRootDescription } from './resources/identity-protection-identity-protection-root';
import { identityProtectionRiskDetectionDescription } from './resources/identity-protection-risk-detection';
import { identityProtectionRiskyServicePrincipalDescription } from './resources/identity-protection-risky-service-principal';
import { identityProtectionActionsDescription } from './resources/identity-protection-actions';
import { identityProtectionRiskyUserDescription } from './resources/identity-protection-risky-user';
import { identityProtectionServicePrincipalRiskDetectionDescription } from './resources/identity-protection-service-principal-risk-detection';
import { informationProtectionInformationProtectionDescription } from './resources/information-protection-information-protection';
import { informationProtectionBitlockerDescription } from './resources/information-protection-bitlocker';
import { informationProtectionThreatAssessmentRequestDescription } from './resources/information-protection-threat-assessment-request';
import { invitationsInvitationDescription } from './resources/invitations-invitation';
import { invitationsUserDescription } from './resources/invitations-user';
import { localizationsOrganizationalBrandingLocalizationDescription } from './resources/localizations-organizational-branding-localization';
import { meUserDescription } from './resources/me-user';
import { meUserActivityDescription } from './resources/me-user-activity';
import { meFunctionsDescription } from './resources/me-functions';
import { meAgreementAcceptanceDescription } from './resources/me-agreement-acceptance';
import { meAppRoleAssignmentDescription } from './resources/me-app-role-assignment';
import { meAuthenticationDescription } from './resources/me-authentication';
import { meActionsDescription } from './resources/me-actions';
import { meCalendarDescription } from './resources/me-calendar';
import { meCalendarGroupDescription } from './resources/me-calendar-group';
import { meEventDescription } from './resources/me-event';
import { meChatDescription } from './resources/me-chat';
import { meContactFolderDescription } from './resources/me-contact-folder';
import { meContactDescription } from './resources/me-contact';
import { meDirectoryObjectDescription } from './resources/me-directory-object';
import { meDeviceManagementTroubleshootingEventDescription } from './resources/me-device-management-troubleshooting-event';
import { meDriveDescription } from './resources/me-drive';
import { meExtensionDescription } from './resources/me-extension';
import { meSiteDescription } from './resources/me-site';
import { meInferenceClassificationDescription } from './resources/me-inference-classification';
import { meOfficeGraphInsightsDescription } from './resources/me-office-graph-insights';
import { meTeamDescription } from './resources/me-team';
import { meLicenseDetailsDescription } from './resources/me-license-details';
import { meMailFolderDescription } from './resources/me-mail-folder';
import { meManagedAppRegistrationDescription } from './resources/me-managed-app-registration';
import { meManagedDeviceDescription } from './resources/me-managed-device';
import { meMessageDescription } from './resources/me-message';
import { meOAuth2PermissionGrantDescription } from './resources/me-o-auth-2-permission-grant';
import { meOnenoteDescription } from './resources/me-onenote';
import { meOnlineMeetingDescription } from './resources/me-online-meeting';
import { meOutlookUserDescription } from './resources/me-outlook-user';
import { mePersonDescription } from './resources/me-person';
import { meProfilePhotoDescription } from './resources/me-profile-photo';
import { mePlannerUserDescription } from './resources/me-planner-user';
import { mePresenceDescription } from './resources/me-presence';
import { meScopedRoleMembershipDescription } from './resources/me-scoped-role-membership';
import { meUserSettingsDescription } from './resources/me-user-settings';
import { meUserTeamworkDescription } from './resources/me-user-teamwork';
import { meTodoDescription } from './resources/me-todo';
import { oauth2PermissionGrantsOAuth2PermissionGrantDescription } from './resources/oauth-2-permission-grants-o-auth-2-permission-grant';
import { oauth2PermissionGrantsFunctionsDescription } from './resources/oauth-2-permission-grants-functions';
import { organizationOrganizationDescription } from './resources/organization-organization';
import { organizationOrganizationalBrandingDescription } from './resources/organization-organizational-branding';
import { organizationCertificateBasedAuthConfigurationDescription } from './resources/organization-certificate-based-auth-configuration';
import { organizationExtensionDescription } from './resources/organization-extension';
import { organizationActionsDescription } from './resources/organization-actions';
import { permissionGrantsResourceSpecificPermissionGrantDescription } from './resources/permission-grants-resource-specific-permission-grant';
import { permissionGrantsActionsDescription } from './resources/permission-grants-actions';
import { placesPlaceDescription } from './resources/places-place';
import { placeRoomDescription } from './resources/place-room';
import { plannerPlannerDescription } from './resources/planner-planner';
import { plannerPlannerBucketDescription } from './resources/planner-planner-bucket';
import { plannerPlannerPlanDescription } from './resources/planner-planner-plan';
import { plannerPlannerTaskDescription } from './resources/planner-planner-task';
import { policiesPolicyRootDescription } from './resources/policies-policy-root';
import { policiesActivityBasedTimeoutPolicyDescription } from './resources/policies-activity-based-timeout-policy';
import { policiesAdminConsentRequestPolicyDescription } from './resources/policies-admin-consent-request-policy';
import { policiesAuthenticationFlowsPolicyDescription } from './resources/policies-authentication-flows-policy';
import { policiesAuthenticationMethodsPolicyDescription } from './resources/policies-authentication-methods-policy';
import { policiesAuthorizationPolicyDescription } from './resources/policies-authorization-policy';
import { policiesClaimsMappingPolicyDescription } from './resources/policies-claims-mapping-policy';
import { policiesConditionalAccessPolicyDescription } from './resources/policies-conditional-access-policy';
import { policiesCrossTenantAccessPolicyDescription } from './resources/policies-cross-tenant-access-policy';
import { policiesActionsDescription } from './resources/policies-actions';
import { policiesFeatureRolloutPolicyDescription } from './resources/policies-feature-rollout-policy';
import { policiesHomeRealmDiscoveryPolicyDescription } from './resources/policies-home-realm-discovery-policy';
import { policiesIdentitySecurityDefaultsEnforcementPolicyDescription } from './resources/policies-identity-security-defaults-enforcement-policy';
import { policiesPermissionGrantPolicyDescription } from './resources/policies-permission-grant-policy';
import { policiesUnifiedRoleManagementPolicyDescription } from './resources/policies-unified-role-management-policy';
import { policiesUnifiedRoleManagementPolicyAssignmentDescription } from './resources/policies-unified-role-management-policy-assignment';
import { policiesTokenIssuancePolicyDescription } from './resources/policies-token-issuance-policy';
import { policiesTokenLifetimePolicyDescription } from './resources/policies-token-lifetime-policy';
import { printPrintDescription } from './resources/print-print';
import { printPrintConnectorDescription } from './resources/print-print-connector';
import { printPrintOperationDescription } from './resources/print-print-operation';
import { printPrinterDescription } from './resources/print-printer';
import { printActionsDescription } from './resources/print-actions';
import { printPrintServiceDescription } from './resources/print-print-service';
import { printPrinterShareDescription } from './resources/print-printer-share';
import { printPrintTaskDefinitionDescription } from './resources/print-print-task-definition';
import { privacyPrivacyDescription } from './resources/privacy-privacy';
import { privacySubjectRightsRequestDescription } from './resources/privacy-subject-rights-request';
import { privacyFunctionsDescription } from './resources/privacy-functions';
import { reportsReportRootDescription } from './resources/reports-report-root';
import { reportsPrintUsageByPrinterDescription } from './resources/reports-print-usage-by-printer';
import { reportsPrintUsageByUserDescription } from './resources/reports-print-usage-by-user';
import { reportsFunctionsDescription } from './resources/reports-functions';
import { reportsSecurityReportsRootDescription } from './resources/reports-security-reports-root';
import { roleManagementRoleManagementDescription } from './resources/role-management-role-management';
import { roleManagementRbacApplicationDescription } from './resources/role-management-rbac-application';
import { roleManagementFunctionsDescription } from './resources/role-management-functions';
import { roleManagementActionsDescription } from './resources/role-management-actions';
import { schemaExtensionsSchemaExtensionDescription } from './resources/schema-extensions-schema-extension';
import { scopedRoleMembershipsScopedRoleMembershipDescription } from './resources/scoped-role-memberships-scoped-role-membership';
import { searchSearchEntityDescription } from './resources/search-search-entity';
import { searchActionsDescription } from './resources/search-actions';
import { securitySecurityDescription } from './resources/security-security';
import { securityAlertDescription } from './resources/security-alert';
import { securityAttackSimulationRootDescription } from './resources/security-attack-simulation-root';
import { securityCasesRootDescription } from './resources/security-cases-root';
import { securityActionsDescription } from './resources/security-actions';
import { securityFunctionsDescription } from './resources/security-functions';
import { securityIncidentDescription } from './resources/security-incident';
import { securitySecureScoreControlProfileDescription } from './resources/security-secure-score-control-profile';
import { securitySecureScoreDescription } from './resources/security-secure-score';
import { servicePrincipalsServicePrincipalDescription } from './resources/service-principals-service-principal';
import { servicePrincipalsAppRoleAssignmentDescription } from './resources/service-principals-app-role-assignment';
import { servicePrincipalsClaimsMappingPolicyDescription } from './resources/service-principals-claims-mapping-policy';
import { servicePrincipalsDirectoryObjectDescription } from './resources/service-principals-directory-object';
import { servicePrincipalsDelegatedPermissionClassificationDescription } from './resources/service-principals-delegated-permission-classification';
import { servicePrincipalsEndpointDescription } from './resources/service-principals-endpoint';
import { servicePrincipalsFederatedIdentityCredentialDescription } from './resources/service-principals-federated-identity-credential';
import { servicePrincipalsHomeRealmDiscoveryPolicyDescription } from './resources/service-principals-home-realm-discovery-policy';
import { servicePrincipalsActionsDescription } from './resources/service-principals-actions';
import { servicePrincipalsOAuth2PermissionGrantDescription } from './resources/service-principals-o-auth-2-permission-grant';
import { servicePrincipalsTokenIssuancePolicyDescription } from './resources/service-principals-token-issuance-policy';
import { servicePrincipalsTokenLifetimePolicyDescription } from './resources/service-principals-token-lifetime-policy';
import { servicePrincipalsFunctionsDescription } from './resources/service-principals-functions';
import { sharesSharedDriveItemDescription } from './resources/shares-shared-drive-item';
import { sharesDriveItemDescription } from './resources/shares-drive-item';
import { sharesListDescription } from './resources/shares-list';
import { sharesActionsDescription } from './resources/shares-actions';
import { sharesFunctionsDescription } from './resources/shares-functions';
import { sharesListItemDescription } from './resources/shares-list-item';
import { sharesPermissionDescription } from './resources/shares-permission';
import { sharesSiteDescription } from './resources/shares-site';
import { sitesSiteDescription } from './resources/sites-site';
import { sitesItemAnalyticsDescription } from './resources/sites-item-analytics';
import { sitesColumnDefinitionDescription } from './resources/sites-column-definition';
import { sitesContentTypeDescription } from './resources/sites-content-type';
import { sitesActionsDescription } from './resources/sites-actions';
import { sitesFunctionsDescription } from './resources/sites-functions';
import { sitesDriveDescription } from './resources/sites-drive';
import { sitesBaseItemDescription } from './resources/sites-base-item';
import { sitesListDescription } from './resources/sites-list';
import { sitesOnenoteDescription } from './resources/sites-onenote';
import { sitesRichLongRunningOperationDescription } from './resources/sites-rich-long-running-operation';
import { sitesPermissionDescription } from './resources/sites-permission';
import { sitesStoreDescription } from './resources/sites-store';
import { solutionsSolutionsRootDescription } from './resources/solutions-solutions-root';
import { solutionsBookingBusinessDescription } from './resources/solutions-booking-business';
import { solutionsActionsDescription } from './resources/solutions-actions';
import { solutionsBookingCurrencyDescription } from './resources/solutions-booking-currency';
import { subscribedSkusSubscribedSkuDescription } from './resources/subscribed-skus-subscribed-sku';
import { subscriptionsSubscriptionDescription } from './resources/subscriptions-subscription';
import { subscriptionsActionsDescription } from './resources/subscriptions-actions';
import { teamsTeamDescription } from './resources/teams-team';
import { teamsChannelDescription } from './resources/teams-channel';
import { teamsActionsDescription } from './resources/teams-actions';
import { teamsFunctionsDescription } from './resources/teams-functions';
import { teamsGroupDescription } from './resources/teams-group';
import { teamsTeamsAppInstallationDescription } from './resources/teams-teams-app-installation';
import { teamsConversationMemberDescription } from './resources/teams-conversation-member';
import { teamsTeamsAsyncOperationDescription } from './resources/teams-teams-async-operation';
import { teamsProfilePhotoDescription } from './resources/teams-profile-photo';
import { teamsScheduleDescription } from './resources/teams-schedule';
import { teamsTeamworkTagDescription } from './resources/teams-teamwork-tag';
import { teamsTeamsTemplateDescription } from './resources/teams-teams-template';
import { teamsTemplatesTeamsTemplateDescription } from './resources/teams-templates-teams-template';
import { teamworkTeamworkDescription } from './resources/teamwork-teamwork';
import { teamworkActionsDescription } from './resources/teamwork-actions';
import { teamworkWorkforceIntegrationDescription } from './resources/teamwork-workforce-integration';
import { tenantRelationshipsTenantRelationshipDescription } from './resources/tenant-relationships-tenant-relationship';
import { tenantRelationshipsDelegatedAdminCustomerDescription } from './resources/tenant-relationships-delegated-admin-customer';
import { tenantRelationshipsDelegatedAdminRelationshipDescription } from './resources/tenant-relationships-delegated-admin-relationship';
import { usersUserDescription } from './resources/users-user';
import { usersUserActivityDescription } from './resources/users-user-activity';
import { usersFunctionsDescription } from './resources/users-functions';
import { usersAgreementAcceptanceDescription } from './resources/users-agreement-acceptance';
import { usersAppRoleAssignmentDescription } from './resources/users-app-role-assignment';
import { usersAuthenticationDescription } from './resources/users-authentication';
import { usersActionsDescription } from './resources/users-actions';
import { usersCalendarDescription } from './resources/users-calendar';
import { usersCalendarGroupDescription } from './resources/users-calendar-group';
import { usersEventDescription } from './resources/users-event';
import { usersChatDescription } from './resources/users-chat';
import { usersContactFolderDescription } from './resources/users-contact-folder';
import { usersContactDescription } from './resources/users-contact';
import { usersDirectoryObjectDescription } from './resources/users-directory-object';
import { usersDeviceManagementTroubleshootingEventDescription } from './resources/users-device-management-troubleshooting-event';
import { usersDriveDescription } from './resources/users-drive';
import { usersExtensionDescription } from './resources/users-extension';
import { usersSiteDescription } from './resources/users-site';
import { usersInferenceClassificationDescription } from './resources/users-inference-classification';
import { usersOfficeGraphInsightsDescription } from './resources/users-office-graph-insights';
import { usersTeamDescription } from './resources/users-team';
import { usersLicenseDetailsDescription } from './resources/users-license-details';
import { usersMailFolderDescription } from './resources/users-mail-folder';
import { usersManagedAppRegistrationDescription } from './resources/users-managed-app-registration';
import { usersManagedDeviceDescription } from './resources/users-managed-device';
import { usersMessageDescription } from './resources/users-message';
import { usersOAuth2PermissionGrantDescription } from './resources/users-o-auth-2-permission-grant';
import { usersOnenoteDescription } from './resources/users-onenote';
import { usersOnlineMeetingDescription } from './resources/users-online-meeting';
import { usersOutlookUserDescription } from './resources/users-outlook-user';
import { usersPersonDescription } from './resources/users-person';
import { usersProfilePhotoDescription } from './resources/users-profile-photo';
import { usersPlannerUserDescription } from './resources/users-planner-user';
import { usersPresenceDescription } from './resources/users-presence';
import { usersScopedRoleMembershipDescription } from './resources/users-scoped-role-membership';
import { usersUserSettingsDescription } from './resources/users-user-settings';
import { usersUserTeamworkDescription } from './resources/users-user-teamwork';
import { usersTodoDescription } from './resources/users-todo';
import { defaultDescription } from './resources/default';

export class MicrosoftGraph implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'microsoft-graph',
		name: 'N8nDevMicrosoftGraph',
		icon: { light: 'file:./microsoft-graph.png', dark: 'file:./microsoft-graph.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'This OData service is located at https://graph.microsoft.com/v1.0',
		defaults: { name: 'microsoft-graph' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevMicrosoftGraphApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Admin Admin",
					"value": "Admin Admin",
					"description": ""
				},
				{
					"name": "Admin Service Announcement",
					"value": "Admin Service Announcement",
					"description": ""
				},
				{
					"name": "Admin Functions",
					"value": "Admin Functions",
					"description": ""
				},
				{
					"name": "Admin Actions",
					"value": "Admin Actions",
					"description": ""
				},
				{
					"name": "Agreement Acceptances Agreement Acceptance",
					"value": "Agreement Acceptances Agreement Acceptance",
					"description": ""
				},
				{
					"name": "Agreements Agreement",
					"value": "Agreements Agreement",
					"description": ""
				},
				{
					"name": "Agreements Agreement Acceptance",
					"value": "Agreements Agreement Acceptance",
					"description": ""
				},
				{
					"name": "Agreements Agreement File",
					"value": "Agreements Agreement File",
					"description": ""
				},
				{
					"name": "Agreements Agreement File Localization",
					"value": "Agreements Agreement File Localization",
					"description": ""
				},
				{
					"name": "App Catalogs App Catalogs",
					"value": "App Catalogs App Catalogs",
					"description": ""
				},
				{
					"name": "App Catalogs Teams App",
					"value": "App Catalogs Teams App",
					"description": ""
				},
				{
					"name": "Applications Application",
					"value": "Applications Application",
					"description": ""
				},
				{
					"name": "Applications Directory Object",
					"value": "Applications Directory Object",
					"description": ""
				},
				{
					"name": "Applications Extension Property",
					"value": "Applications Extension Property",
					"description": ""
				},
				{
					"name": "Applications Federated Identity Credential",
					"value": "Applications Federated Identity Credential",
					"description": ""
				},
				{
					"name": "Applications Home Realm Discovery Policy",
					"value": "Applications Home Realm Discovery Policy",
					"description": ""
				},
				{
					"name": "Applications Actions",
					"value": "Applications Actions",
					"description": ""
				},
				{
					"name": "Directory Object App Role Assignment",
					"value": "Directory Object App Role Assignment",
					"description": ""
				},
				{
					"name": "Directory Object Endpoint",
					"value": "Directory Object Endpoint",
					"description": ""
				},
				{
					"name": "Directory Object Service Principal",
					"value": "Directory Object Service Principal",
					"description": ""
				},
				{
					"name": "Directory Object User",
					"value": "Directory Object User",
					"description": ""
				},
				{
					"name": "Applications Token Issuance Policy",
					"value": "Applications Token Issuance Policy",
					"description": ""
				},
				{
					"name": "Applications Token Lifetime Policy",
					"value": "Applications Token Lifetime Policy",
					"description": ""
				},
				{
					"name": "Applications Functions",
					"value": "Applications Functions",
					"description": ""
				},
				{
					"name": "Application Templates Application Template",
					"value": "Application Templates Application Template",
					"description": ""
				},
				{
					"name": "Application Templates Actions",
					"value": "Application Templates Actions",
					"description": ""
				},
				{
					"name": "Audit Logs Audit Log Root",
					"value": "Audit Logs Audit Log Root",
					"description": ""
				},
				{
					"name": "Audit Logs Directory Audit",
					"value": "Audit Logs Directory Audit",
					"description": ""
				},
				{
					"name": "Audit Logs Provisioning Object Summary",
					"value": "Audit Logs Provisioning Object Summary",
					"description": ""
				},
				{
					"name": "Audit Logs Sign In",
					"value": "Audit Logs Sign In",
					"description": ""
				},
				{
					"name": "Authentication Method Configurations Authentication Method Configuration",
					"value": "Authentication Method Configurations Authentication Method Configuration",
					"description": ""
				},
				{
					"name": "Authentication Methods Policy Authentication Methods Policy",
					"value": "Authentication Methods Policy Authentication Methods Policy",
					"description": ""
				},
				{
					"name": "Authentication Methods Policy Authentication Method Configuration",
					"value": "Authentication Methods Policy Authentication Method Configuration",
					"description": ""
				},
				{
					"name": "Branding Organizational Branding",
					"value": "Branding Organizational Branding",
					"description": ""
				},
				{
					"name": "Branding Organizational Branding Localization",
					"value": "Branding Organizational Branding Localization",
					"description": ""
				},
				{
					"name": "Certificate Based Auth Configuration Certificate Based Auth Configuration",
					"value": "Certificate Based Auth Configuration Certificate Based Auth Configuration",
					"description": ""
				},
				{
					"name": "Chats Chat",
					"value": "Chats Chat",
					"description": ""
				},
				{
					"name": "Chats Teams App Installation",
					"value": "Chats Teams App Installation",
					"description": ""
				},
				{
					"name": "Chats Actions",
					"value": "Chats Actions",
					"description": ""
				},
				{
					"name": "Chats Chat Message Info",
					"value": "Chats Chat Message Info",
					"description": ""
				},
				{
					"name": "Chats Conversation Member",
					"value": "Chats Conversation Member",
					"description": ""
				},
				{
					"name": "Chats Chat Message",
					"value": "Chats Chat Message",
					"description": ""
				},
				{
					"name": "Chats Functions",
					"value": "Chats Functions",
					"description": ""
				},
				{
					"name": "Chats Pinned Chat Message Info",
					"value": "Chats Pinned Chat Message Info",
					"description": ""
				},
				{
					"name": "Chats Teams Tab",
					"value": "Chats Teams Tab",
					"description": ""
				},
				{
					"name": "Communications Cloud Communications",
					"value": "Communications Cloud Communications",
					"description": ""
				},
				{
					"name": "Communications Call Record",
					"value": "Communications Call Record",
					"description": ""
				},
				{
					"name": "Communications Functions",
					"value": "Communications Functions",
					"description": ""
				},
				{
					"name": "Communications Call",
					"value": "Communications Call",
					"description": ""
				},
				{
					"name": "Communications Actions",
					"value": "Communications Actions",
					"description": ""
				},
				{
					"name": "Communications Online Meeting",
					"value": "Communications Online Meeting",
					"description": ""
				},
				{
					"name": "Communications Presence",
					"value": "Communications Presence",
					"description": ""
				},
				{
					"name": "Compliance Compliance",
					"value": "Compliance Compliance",
					"description": ""
				},
				{
					"name": "Connections External Connection",
					"value": "Connections External Connection",
					"description": ""
				},
				{
					"name": "Connections External Group",
					"value": "Connections External Group",
					"description": ""
				},
				{
					"name": "Connections External Item",
					"value": "Connections External Item",
					"description": ""
				},
				{
					"name": "Connections Connection Operation",
					"value": "Connections Connection Operation",
					"description": ""
				},
				{
					"name": "Connections Schema",
					"value": "Connections Schema",
					"description": ""
				},
				{
					"name": "Contacts Org Contact",
					"value": "Contacts Org Contact",
					"description": ""
				},
				{
					"name": "Contacts Directory Object",
					"value": "Contacts Directory Object",
					"description": ""
				},
				{
					"name": "Directory Object Org Contact",
					"value": "Directory Object Org Contact",
					"description": ""
				},
				{
					"name": "Directory Object Application",
					"value": "Directory Object Application",
					"description": ""
				},
				{
					"name": "Directory Object Device",
					"value": "Directory Object Device",
					"description": ""
				},
				{
					"name": "Directory Object Group",
					"value": "Directory Object Group",
					"description": ""
				},
				{
					"name": "Contacts Actions",
					"value": "Contacts Actions",
					"description": ""
				},
				{
					"name": "Contacts Functions",
					"value": "Contacts Functions",
					"description": ""
				},
				{
					"name": "Contracts Contract",
					"value": "Contracts Contract",
					"description": ""
				},
				{
					"name": "Contracts Actions",
					"value": "Contracts Actions",
					"description": ""
				},
				{
					"name": "Data Policy Operations Data Policy Operation",
					"value": "Data Policy Operations Data Policy Operation",
					"description": ""
				},
				{
					"name": "Device App Management Device App Management",
					"value": "Device App Management Device App Management",
					"description": ""
				},
				{
					"name": "Device App Management Android Managed App Protection",
					"value": "Device App Management Android Managed App Protection",
					"description": ""
				},
				{
					"name": "Device App Management Default Managed App Protection",
					"value": "Device App Management Default Managed App Protection",
					"description": ""
				},
				{
					"name": "Device App Management Ios Managed App Protection",
					"value": "Device App Management Ios Managed App Protection",
					"description": ""
				},
				{
					"name": "Device App Management Managed App Policy",
					"value": "Device App Management Managed App Policy",
					"description": ""
				},
				{
					"name": "Device App Management Actions",
					"value": "Device App Management Actions",
					"description": ""
				},
				{
					"name": "Device App Management Managed App Registration",
					"value": "Device App Management Managed App Registration",
					"description": ""
				},
				{
					"name": "Device App Management Functions",
					"value": "Device App Management Functions",
					"description": ""
				},
				{
					"name": "Device App Management Managed App Status",
					"value": "Device App Management Managed App Status",
					"description": ""
				},
				{
					"name": "Device App Management Managed E Book",
					"value": "Device App Management Managed E Book",
					"description": ""
				},
				{
					"name": "Device App Management Mdm Windows Information Protection Policy",
					"value": "Device App Management Mdm Windows Information Protection Policy",
					"description": ""
				},
				{
					"name": "Device App Management Mobile App Category",
					"value": "Device App Management Mobile App Category",
					"description": ""
				},
				{
					"name": "Device App Management Managed Device Mobile App Configuration",
					"value": "Device App Management Managed Device Mobile App Configuration",
					"description": ""
				},
				{
					"name": "Device App Management Mobile App",
					"value": "Device App Management Mobile App",
					"description": ""
				},
				{
					"name": "Mobile App Managed Mobile Lob App",
					"value": "Mobile App Managed Mobile Lob App",
					"description": ""
				},
				{
					"name": "Mobile App Mobile Lob App",
					"value": "Mobile App Mobile Lob App",
					"description": ""
				},
				{
					"name": "Device App Management Targeted Managed App Configuration",
					"value": "Device App Management Targeted Managed App Configuration",
					"description": ""
				},
				{
					"name": "Device App Management Vpp Token",
					"value": "Device App Management Vpp Token",
					"description": ""
				},
				{
					"name": "Device App Management Windows Information Protection Policy",
					"value": "Device App Management Windows Information Protection Policy",
					"description": ""
				},
				{
					"name": "Device Management Device Management",
					"value": "Device Management Device Management",
					"description": ""
				},
				{
					"name": "Device Management Apple Push Notification Certificate",
					"value": "Device Management Apple Push Notification Certificate",
					"description": ""
				},
				{
					"name": "Device Management Functions",
					"value": "Device Management Functions",
					"description": ""
				},
				{
					"name": "Device Management Audit Event",
					"value": "Device Management Audit Event",
					"description": ""
				},
				{
					"name": "Device Management Compliance Management Partner",
					"value": "Device Management Compliance Management Partner",
					"description": ""
				},
				{
					"name": "Device Management On Premises Conditional Access Settings",
					"value": "Device Management On Premises Conditional Access Settings",
					"description": ""
				},
				{
					"name": "Device Management Detected App",
					"value": "Device Management Detected App",
					"description": ""
				},
				{
					"name": "Device Management Device Category",
					"value": "Device Management Device Category",
					"description": ""
				},
				{
					"name": "Device Management Device Compliance Policy",
					"value": "Device Management Device Compliance Policy",
					"description": ""
				},
				{
					"name": "Device Management Actions",
					"value": "Device Management Actions",
					"description": ""
				},
				{
					"name": "Device Management Device Compliance Policy Device State Summary",
					"value": "Device Management Device Compliance Policy Device State Summary",
					"description": ""
				},
				{
					"name": "Device Management Device Compliance Policy Setting State Summary",
					"value": "Device Management Device Compliance Policy Setting State Summary",
					"description": ""
				},
				{
					"name": "Device Management Device Configuration Device State Summary",
					"value": "Device Management Device Configuration Device State Summary",
					"description": ""
				},
				{
					"name": "Device Management Device Configuration",
					"value": "Device Management Device Configuration",
					"description": ""
				},
				{
					"name": "Device Management Device Enrollment Configuration",
					"value": "Device Management Device Enrollment Configuration",
					"description": ""
				},
				{
					"name": "Device Management Device Management Partner",
					"value": "Device Management Device Management Partner",
					"description": ""
				},
				{
					"name": "Device Management Device Management Exchange Connector",
					"value": "Device Management Device Management Exchange Connector",
					"description": ""
				},
				{
					"name": "Device Management Imported Windows Autopilot Device Identity",
					"value": "Device Management Imported Windows Autopilot Device Identity",
					"description": ""
				},
				{
					"name": "Device Management Ios Update Device Status",
					"value": "Device Management Ios Update Device Status",
					"description": ""
				},
				{
					"name": "Device Management Managed Device Overview",
					"value": "Device Management Managed Device Overview",
					"description": ""
				},
				{
					"name": "Device Management Managed Device",
					"value": "Device Management Managed Device",
					"description": ""
				},
				{
					"name": "Device Management Mobile Threat Defense Connector",
					"value": "Device Management Mobile Threat Defense Connector",
					"description": ""
				},
				{
					"name": "Device Management Notification Message Template",
					"value": "Device Management Notification Message Template",
					"description": ""
				},
				{
					"name": "Device Management Remote Assistance Partner",
					"value": "Device Management Remote Assistance Partner",
					"description": ""
				},
				{
					"name": "Device Management Device Management Reports",
					"value": "Device Management Device Management Reports",
					"description": ""
				},
				{
					"name": "Device Management Resource Operation",
					"value": "Device Management Resource Operation",
					"description": ""
				},
				{
					"name": "Device Management Device And App Management Role Assignment",
					"value": "Device Management Device And App Management Role Assignment",
					"description": ""
				},
				{
					"name": "Device Management Role Definition",
					"value": "Device Management Role Definition",
					"description": ""
				},
				{
					"name": "Device Management Software Update Status Summary",
					"value": "Device Management Software Update Status Summary",
					"description": ""
				},
				{
					"name": "Device Management Telecom Expense Management Partner",
					"value": "Device Management Telecom Expense Management Partner",
					"description": ""
				},
				{
					"name": "Device Management Terms And Conditions",
					"value": "Device Management Terms And Conditions",
					"description": ""
				},
				{
					"name": "Device Management Device Management Troubleshooting Event",
					"value": "Device Management Device Management Troubleshooting Event",
					"description": ""
				},
				{
					"name": "Device Management Windows Autopilot Device Identity",
					"value": "Device Management Windows Autopilot Device Identity",
					"description": ""
				},
				{
					"name": "Device Management Windows Information Protection App Learning Summary",
					"value": "Device Management Windows Information Protection App Learning Summary",
					"description": ""
				},
				{
					"name": "Device Management Windows Information Protection Network Learning Summary",
					"value": "Device Management Windows Information Protection Network Learning Summary",
					"description": ""
				},
				{
					"name": "Devices Device",
					"value": "Devices Device",
					"description": ""
				},
				{
					"name": "Devices Extension",
					"value": "Devices Extension",
					"description": ""
				},
				{
					"name": "Devices Directory Object",
					"value": "Devices Directory Object",
					"description": ""
				},
				{
					"name": "Devices Actions",
					"value": "Devices Actions",
					"description": ""
				},
				{
					"name": "Devices Functions",
					"value": "Devices Functions",
					"description": ""
				},
				{
					"name": "Directory Directory",
					"value": "Directory Directory",
					"description": ""
				},
				{
					"name": "Directory Administrative Unit",
					"value": "Directory Administrative Unit",
					"description": ""
				},
				{
					"name": "Directory Functions",
					"value": "Directory Functions",
					"description": ""
				},
				{
					"name": "Directory Directory Object",
					"value": "Directory Directory Object",
					"description": ""
				},
				{
					"name": "Directory Actions",
					"value": "Directory Actions",
					"description": ""
				},
				{
					"name": "Directory Identity Provider Base",
					"value": "Directory Identity Provider Base",
					"description": ""
				},
				{
					"name": "Directory Objects Directory Object",
					"value": "Directory Objects Directory Object",
					"description": ""
				},
				{
					"name": "Directory Objects Actions",
					"value": "Directory Objects Actions",
					"description": ""
				},
				{
					"name": "Directory Roles Directory Role",
					"value": "Directory Roles Directory Role",
					"description": ""
				},
				{
					"name": "Directory Roles Directory Object",
					"value": "Directory Roles Directory Object",
					"description": ""
				},
				{
					"name": "Directory Roles Actions",
					"value": "Directory Roles Actions",
					"description": ""
				},
				{
					"name": "Directory Roles Scoped Role Membership",
					"value": "Directory Roles Scoped Role Membership",
					"description": ""
				},
				{
					"name": "Directory Roles Functions",
					"value": "Directory Roles Functions",
					"description": ""
				},
				{
					"name": "Directory Role Templates Directory Role Template",
					"value": "Directory Role Templates Directory Role Template",
					"description": ""
				},
				{
					"name": "Directory Role Templates Actions",
					"value": "Directory Role Templates Actions",
					"description": ""
				},
				{
					"name": "Domain Dns Records Domain Dns Record",
					"value": "Domain Dns Records Domain Dns Record",
					"description": ""
				},
				{
					"name": "Domains Domain",
					"value": "Domains Domain",
					"description": ""
				},
				{
					"name": "Domains Directory Object",
					"value": "Domains Directory Object",
					"description": ""
				},
				{
					"name": "Domains Internal Domain Federation",
					"value": "Domains Internal Domain Federation",
					"description": ""
				},
				{
					"name": "Domains Actions",
					"value": "Domains Actions",
					"description": ""
				},
				{
					"name": "Domains Domain Dns Record",
					"value": "Domains Domain Dns Record",
					"description": ""
				},
				{
					"name": "Drives Drive",
					"value": "Drives Drive",
					"description": ""
				},
				{
					"name": "Drives Drive Item",
					"value": "Drives Drive Item",
					"description": ""
				},
				{
					"name": "Drives Actions",
					"value": "Drives Actions",
					"description": ""
				},
				{
					"name": "Drives Functions",
					"value": "Drives Functions",
					"description": ""
				},
				{
					"name": "Drives List",
					"value": "Drives List",
					"description": ""
				},
				{
					"name": "Education Education Root",
					"value": "Education Education Root",
					"description": ""
				},
				{
					"name": "Education Education Class",
					"value": "Education Education Class",
					"description": ""
				},
				{
					"name": "Education Functions",
					"value": "Education Functions",
					"description": ""
				},
				{
					"name": "Education Actions",
					"value": "Education Actions",
					"description": ""
				},
				{
					"name": "Education Education User",
					"value": "Education Education User",
					"description": ""
				},
				{
					"name": "Education Education School",
					"value": "Education Education School",
					"description": ""
				},
				{
					"name": "External External",
					"value": "External External",
					"description": ""
				},
				{
					"name": "External External Connection",
					"value": "External External Connection",
					"description": ""
				},
				{
					"name": "Group Lifecycle Policies Group Lifecycle Policy",
					"value": "Group Lifecycle Policies Group Lifecycle Policy",
					"description": ""
				},
				{
					"name": "Group Lifecycle Policies Actions",
					"value": "Group Lifecycle Policies Actions",
					"description": ""
				},
				{
					"name": "Groups Group",
					"value": "Groups Group",
					"description": ""
				},
				{
					"name": "Groups Directory Object",
					"value": "Groups Directory Object",
					"description": ""
				},
				{
					"name": "Groups App Role Assignment",
					"value": "Groups App Role Assignment",
					"description": ""
				},
				{
					"name": "Groups Calendar",
					"value": "Groups Calendar",
					"description": ""
				},
				{
					"name": "Groups Actions",
					"value": "Groups Actions",
					"description": ""
				},
				{
					"name": "Groups Functions",
					"value": "Groups Functions",
					"description": ""
				},
				{
					"name": "Groups Event",
					"value": "Groups Event",
					"description": ""
				},
				{
					"name": "Groups Conversation",
					"value": "Groups Conversation",
					"description": ""
				},
				{
					"name": "Groups Drive",
					"value": "Groups Drive",
					"description": ""
				},
				{
					"name": "Groups Extension",
					"value": "Groups Extension",
					"description": ""
				},
				{
					"name": "Groups Group Lifecycle Policy",
					"value": "Groups Group Lifecycle Policy",
					"description": ""
				},
				{
					"name": "Groups Onenote",
					"value": "Groups Onenote",
					"description": ""
				},
				{
					"name": "Groups Resource Specific Permission Grant",
					"value": "Groups Resource Specific Permission Grant",
					"description": ""
				},
				{
					"name": "Groups Profile Photo",
					"value": "Groups Profile Photo",
					"description": ""
				},
				{
					"name": "Groups Planner Group",
					"value": "Groups Planner Group",
					"description": ""
				},
				{
					"name": "Groups Group Setting",
					"value": "Groups Group Setting",
					"description": ""
				},
				{
					"name": "Groups Site",
					"value": "Groups Site",
					"description": ""
				},
				{
					"name": "Groups Team",
					"value": "Groups Team",
					"description": ""
				},
				{
					"name": "Groups Conversation Thread",
					"value": "Groups Conversation Thread",
					"description": ""
				},
				{
					"name": "Group Settings Group Setting",
					"value": "Group Settings Group Setting",
					"description": ""
				},
				{
					"name": "Group Setting Templates Group Setting Template",
					"value": "Group Setting Templates Group Setting Template",
					"description": ""
				},
				{
					"name": "Group Setting Templates Actions",
					"value": "Group Setting Templates Actions",
					"description": ""
				},
				{
					"name": "Identity Identity Container",
					"value": "Identity Identity Container",
					"description": ""
				},
				{
					"name": "Identity Identity Api Connector",
					"value": "Identity Identity Api Connector",
					"description": ""
				},
				{
					"name": "Identity Actions",
					"value": "Identity Actions",
					"description": ""
				},
				{
					"name": "Identity B 2 X Identity User Flow",
					"value": "Identity B 2 X Identity User Flow",
					"description": ""
				},
				{
					"name": "Identity Functions",
					"value": "Identity Functions",
					"description": ""
				},
				{
					"name": "Identity Conditional Access Root",
					"value": "Identity Conditional Access Root",
					"description": ""
				},
				{
					"name": "Identity Identity Provider Base",
					"value": "Identity Identity Provider Base",
					"description": ""
				},
				{
					"name": "Identity Identity User Flow Attribute",
					"value": "Identity Identity User Flow Attribute",
					"description": ""
				},
				{
					"name": "Identity Governance Identity Governance",
					"value": "Identity Governance Identity Governance",
					"description": ""
				},
				{
					"name": "Identity Governance Access Review Set",
					"value": "Identity Governance Access Review Set",
					"description": ""
				},
				{
					"name": "Identity Governance Functions",
					"value": "Identity Governance Functions",
					"description": ""
				},
				{
					"name": "Identity Governance Actions",
					"value": "Identity Governance Actions",
					"description": ""
				},
				{
					"name": "Identity Governance App Consent Approval Route",
					"value": "Identity Governance App Consent Approval Route",
					"description": ""
				},
				{
					"name": "Identity Governance Entitlement Management",
					"value": "Identity Governance Entitlement Management",
					"description": ""
				},
				{
					"name": "Identity Governance Terms Of Use Container",
					"value": "Identity Governance Terms Of Use Container",
					"description": ""
				},
				{
					"name": "Identity Protection Identity Protection Root",
					"value": "Identity Protection Identity Protection Root",
					"description": ""
				},
				{
					"name": "Identity Protection Risk Detection",
					"value": "Identity Protection Risk Detection",
					"description": ""
				},
				{
					"name": "Identity Protection Risky Service Principal",
					"value": "Identity Protection Risky Service Principal",
					"description": ""
				},
				{
					"name": "Identity Protection Actions",
					"value": "Identity Protection Actions",
					"description": ""
				},
				{
					"name": "Identity Protection Risky User",
					"value": "Identity Protection Risky User",
					"description": ""
				},
				{
					"name": "Identity Protection Service Principal Risk Detection",
					"value": "Identity Protection Service Principal Risk Detection",
					"description": ""
				},
				{
					"name": "Information Protection Information Protection",
					"value": "Information Protection Information Protection",
					"description": ""
				},
				{
					"name": "Information Protection Bitlocker",
					"value": "Information Protection Bitlocker",
					"description": ""
				},
				{
					"name": "Information Protection Threat Assessment Request",
					"value": "Information Protection Threat Assessment Request",
					"description": ""
				},
				{
					"name": "Invitations Invitation",
					"value": "Invitations Invitation",
					"description": ""
				},
				{
					"name": "Invitations User",
					"value": "Invitations User",
					"description": ""
				},
				{
					"name": "Localizations Organizational Branding Localization",
					"value": "Localizations Organizational Branding Localization",
					"description": ""
				},
				{
					"name": "Me User",
					"value": "Me User",
					"description": ""
				},
				{
					"name": "Me User Activity",
					"value": "Me User Activity",
					"description": ""
				},
				{
					"name": "Me Functions",
					"value": "Me Functions",
					"description": ""
				},
				{
					"name": "Me Agreement Acceptance",
					"value": "Me Agreement Acceptance",
					"description": ""
				},
				{
					"name": "Me App Role Assignment",
					"value": "Me App Role Assignment",
					"description": ""
				},
				{
					"name": "Me Authentication",
					"value": "Me Authentication",
					"description": ""
				},
				{
					"name": "Me Actions",
					"value": "Me Actions",
					"description": ""
				},
				{
					"name": "Me Calendar",
					"value": "Me Calendar",
					"description": ""
				},
				{
					"name": "Me Calendar Group",
					"value": "Me Calendar Group",
					"description": ""
				},
				{
					"name": "Me Event",
					"value": "Me Event",
					"description": ""
				},
				{
					"name": "Me Chat",
					"value": "Me Chat",
					"description": ""
				},
				{
					"name": "Me Contact Folder",
					"value": "Me Contact Folder",
					"description": ""
				},
				{
					"name": "Me Contact",
					"value": "Me Contact",
					"description": ""
				},
				{
					"name": "Me Directory Object",
					"value": "Me Directory Object",
					"description": ""
				},
				{
					"name": "Me Device Management Troubleshooting Event",
					"value": "Me Device Management Troubleshooting Event",
					"description": ""
				},
				{
					"name": "Me Drive",
					"value": "Me Drive",
					"description": ""
				},
				{
					"name": "Me Extension",
					"value": "Me Extension",
					"description": ""
				},
				{
					"name": "Me Site",
					"value": "Me Site",
					"description": ""
				},
				{
					"name": "Me Inference Classification",
					"value": "Me Inference Classification",
					"description": ""
				},
				{
					"name": "Me Office Graph Insights",
					"value": "Me Office Graph Insights",
					"description": ""
				},
				{
					"name": "Me Team",
					"value": "Me Team",
					"description": ""
				},
				{
					"name": "Me License Details",
					"value": "Me License Details",
					"description": ""
				},
				{
					"name": "Me Mail Folder",
					"value": "Me Mail Folder",
					"description": ""
				},
				{
					"name": "Me Managed App Registration",
					"value": "Me Managed App Registration",
					"description": ""
				},
				{
					"name": "Me Managed Device",
					"value": "Me Managed Device",
					"description": ""
				},
				{
					"name": "Me Message",
					"value": "Me Message",
					"description": ""
				},
				{
					"name": "Me O Auth 2 Permission Grant",
					"value": "Me O Auth 2 Permission Grant",
					"description": ""
				},
				{
					"name": "Me Onenote",
					"value": "Me Onenote",
					"description": ""
				},
				{
					"name": "Me Online Meeting",
					"value": "Me Online Meeting",
					"description": ""
				},
				{
					"name": "Me Outlook User",
					"value": "Me Outlook User",
					"description": ""
				},
				{
					"name": "Me Person",
					"value": "Me Person",
					"description": ""
				},
				{
					"name": "Me Profile Photo",
					"value": "Me Profile Photo",
					"description": ""
				},
				{
					"name": "Me Planner User",
					"value": "Me Planner User",
					"description": ""
				},
				{
					"name": "Me Presence",
					"value": "Me Presence",
					"description": ""
				},
				{
					"name": "Me Scoped Role Membership",
					"value": "Me Scoped Role Membership",
					"description": ""
				},
				{
					"name": "Me User Settings",
					"value": "Me User Settings",
					"description": ""
				},
				{
					"name": "Me User Teamwork",
					"value": "Me User Teamwork",
					"description": ""
				},
				{
					"name": "Me Todo",
					"value": "Me Todo",
					"description": ""
				},
				{
					"name": "Oauth 2 Permission Grants O Auth 2 Permission Grant",
					"value": "Oauth 2 Permission Grants O Auth 2 Permission Grant",
					"description": ""
				},
				{
					"name": "Oauth 2 Permission Grants Functions",
					"value": "Oauth 2 Permission Grants Functions",
					"description": ""
				},
				{
					"name": "Organization Organization",
					"value": "Organization Organization",
					"description": ""
				},
				{
					"name": "Organization Organizational Branding",
					"value": "Organization Organizational Branding",
					"description": ""
				},
				{
					"name": "Organization Certificate Based Auth Configuration",
					"value": "Organization Certificate Based Auth Configuration",
					"description": ""
				},
				{
					"name": "Organization Extension",
					"value": "Organization Extension",
					"description": ""
				},
				{
					"name": "Organization Actions",
					"value": "Organization Actions",
					"description": ""
				},
				{
					"name": "Permission Grants Resource Specific Permission Grant",
					"value": "Permission Grants Resource Specific Permission Grant",
					"description": ""
				},
				{
					"name": "Permission Grants Actions",
					"value": "Permission Grants Actions",
					"description": ""
				},
				{
					"name": "Places Place",
					"value": "Places Place",
					"description": ""
				},
				{
					"name": "Place Room",
					"value": "Place Room",
					"description": ""
				},
				{
					"name": "Planner Planner",
					"value": "Planner Planner",
					"description": ""
				},
				{
					"name": "Planner Planner Bucket",
					"value": "Planner Planner Bucket",
					"description": ""
				},
				{
					"name": "Planner Planner Plan",
					"value": "Planner Planner Plan",
					"description": ""
				},
				{
					"name": "Planner Planner Task",
					"value": "Planner Planner Task",
					"description": ""
				},
				{
					"name": "Policies Policy Root",
					"value": "Policies Policy Root",
					"description": ""
				},
				{
					"name": "Policies Activity Based Timeout Policy",
					"value": "Policies Activity Based Timeout Policy",
					"description": ""
				},
				{
					"name": "Policies Admin Consent Request Policy",
					"value": "Policies Admin Consent Request Policy",
					"description": ""
				},
				{
					"name": "Policies Authentication Flows Policy",
					"value": "Policies Authentication Flows Policy",
					"description": ""
				},
				{
					"name": "Policies Authentication Methods Policy",
					"value": "Policies Authentication Methods Policy",
					"description": ""
				},
				{
					"name": "Policies Authorization Policy",
					"value": "Policies Authorization Policy",
					"description": ""
				},
				{
					"name": "Policies Claims Mapping Policy",
					"value": "Policies Claims Mapping Policy",
					"description": ""
				},
				{
					"name": "Policies Conditional Access Policy",
					"value": "Policies Conditional Access Policy",
					"description": ""
				},
				{
					"name": "Policies Cross Tenant Access Policy",
					"value": "Policies Cross Tenant Access Policy",
					"description": ""
				},
				{
					"name": "Policies Actions",
					"value": "Policies Actions",
					"description": ""
				},
				{
					"name": "Policies Feature Rollout Policy",
					"value": "Policies Feature Rollout Policy",
					"description": ""
				},
				{
					"name": "Policies Home Realm Discovery Policy",
					"value": "Policies Home Realm Discovery Policy",
					"description": ""
				},
				{
					"name": "Policies Identity Security Defaults Enforcement Policy",
					"value": "Policies Identity Security Defaults Enforcement Policy",
					"description": ""
				},
				{
					"name": "Policies Permission Grant Policy",
					"value": "Policies Permission Grant Policy",
					"description": ""
				},
				{
					"name": "Policies Unified Role Management Policy",
					"value": "Policies Unified Role Management Policy",
					"description": ""
				},
				{
					"name": "Policies Unified Role Management Policy Assignment",
					"value": "Policies Unified Role Management Policy Assignment",
					"description": ""
				},
				{
					"name": "Policies Token Issuance Policy",
					"value": "Policies Token Issuance Policy",
					"description": ""
				},
				{
					"name": "Policies Token Lifetime Policy",
					"value": "Policies Token Lifetime Policy",
					"description": ""
				},
				{
					"name": "Print Print",
					"value": "Print Print",
					"description": ""
				},
				{
					"name": "Print Print Connector",
					"value": "Print Print Connector",
					"description": ""
				},
				{
					"name": "Print Print Operation",
					"value": "Print Print Operation",
					"description": ""
				},
				{
					"name": "Print Printer",
					"value": "Print Printer",
					"description": ""
				},
				{
					"name": "Print Actions",
					"value": "Print Actions",
					"description": ""
				},
				{
					"name": "Print Print Service",
					"value": "Print Print Service",
					"description": ""
				},
				{
					"name": "Print Printer Share",
					"value": "Print Printer Share",
					"description": ""
				},
				{
					"name": "Print Print Task Definition",
					"value": "Print Print Task Definition",
					"description": ""
				},
				{
					"name": "Privacy Privacy",
					"value": "Privacy Privacy",
					"description": ""
				},
				{
					"name": "Privacy Subject Rights Request",
					"value": "Privacy Subject Rights Request",
					"description": ""
				},
				{
					"name": "Privacy Functions",
					"value": "Privacy Functions",
					"description": ""
				},
				{
					"name": "Reports Report Root",
					"value": "Reports Report Root",
					"description": ""
				},
				{
					"name": "Reports Print Usage By Printer",
					"value": "Reports Print Usage By Printer",
					"description": ""
				},
				{
					"name": "Reports Print Usage By User",
					"value": "Reports Print Usage By User",
					"description": ""
				},
				{
					"name": "Reports Functions",
					"value": "Reports Functions",
					"description": ""
				},
				{
					"name": "Reports Security Reports Root",
					"value": "Reports Security Reports Root",
					"description": ""
				},
				{
					"name": "Role Management Role Management",
					"value": "Role Management Role Management",
					"description": ""
				},
				{
					"name": "Role Management Rbac Application",
					"value": "Role Management Rbac Application",
					"description": ""
				},
				{
					"name": "Role Management Functions",
					"value": "Role Management Functions",
					"description": ""
				},
				{
					"name": "Role Management Actions",
					"value": "Role Management Actions",
					"description": ""
				},
				{
					"name": "Schema Extensions Schema Extension",
					"value": "Schema Extensions Schema Extension",
					"description": ""
				},
				{
					"name": "Scoped Role Memberships Scoped Role Membership",
					"value": "Scoped Role Memberships Scoped Role Membership",
					"description": ""
				},
				{
					"name": "Search Search Entity",
					"value": "Search Search Entity",
					"description": ""
				},
				{
					"name": "Search Actions",
					"value": "Search Actions",
					"description": ""
				},
				{
					"name": "Security Security",
					"value": "Security Security",
					"description": ""
				},
				{
					"name": "Security Alert",
					"value": "Security Alert",
					"description": ""
				},
				{
					"name": "Security Attack Simulation Root",
					"value": "Security Attack Simulation Root",
					"description": ""
				},
				{
					"name": "Security Cases Root",
					"value": "Security Cases Root",
					"description": ""
				},
				{
					"name": "Security Actions",
					"value": "Security Actions",
					"description": ""
				},
				{
					"name": "Security Functions",
					"value": "Security Functions",
					"description": ""
				},
				{
					"name": "Security Incident",
					"value": "Security Incident",
					"description": ""
				},
				{
					"name": "Security Secure Score Control Profile",
					"value": "Security Secure Score Control Profile",
					"description": ""
				},
				{
					"name": "Security Secure Score",
					"value": "Security Secure Score",
					"description": ""
				},
				{
					"name": "Service Principals Service Principal",
					"value": "Service Principals Service Principal",
					"description": ""
				},
				{
					"name": "Service Principals App Role Assignment",
					"value": "Service Principals App Role Assignment",
					"description": ""
				},
				{
					"name": "Service Principals Claims Mapping Policy",
					"value": "Service Principals Claims Mapping Policy",
					"description": ""
				},
				{
					"name": "Service Principals Directory Object",
					"value": "Service Principals Directory Object",
					"description": ""
				},
				{
					"name": "Service Principals Delegated Permission Classification",
					"value": "Service Principals Delegated Permission Classification",
					"description": ""
				},
				{
					"name": "Service Principals Endpoint",
					"value": "Service Principals Endpoint",
					"description": ""
				},
				{
					"name": "Service Principals Federated Identity Credential",
					"value": "Service Principals Federated Identity Credential",
					"description": ""
				},
				{
					"name": "Service Principals Home Realm Discovery Policy",
					"value": "Service Principals Home Realm Discovery Policy",
					"description": ""
				},
				{
					"name": "Service Principals Actions",
					"value": "Service Principals Actions",
					"description": ""
				},
				{
					"name": "Service Principals O Auth 2 Permission Grant",
					"value": "Service Principals O Auth 2 Permission Grant",
					"description": ""
				},
				{
					"name": "Service Principals Token Issuance Policy",
					"value": "Service Principals Token Issuance Policy",
					"description": ""
				},
				{
					"name": "Service Principals Token Lifetime Policy",
					"value": "Service Principals Token Lifetime Policy",
					"description": ""
				},
				{
					"name": "Service Principals Functions",
					"value": "Service Principals Functions",
					"description": ""
				},
				{
					"name": "Shares Shared Drive Item",
					"value": "Shares Shared Drive Item",
					"description": ""
				},
				{
					"name": "Shares Drive Item",
					"value": "Shares Drive Item",
					"description": ""
				},
				{
					"name": "Shares List",
					"value": "Shares List",
					"description": ""
				},
				{
					"name": "Shares Actions",
					"value": "Shares Actions",
					"description": ""
				},
				{
					"name": "Shares Functions",
					"value": "Shares Functions",
					"description": ""
				},
				{
					"name": "Shares List Item",
					"value": "Shares List Item",
					"description": ""
				},
				{
					"name": "Shares Permission",
					"value": "Shares Permission",
					"description": ""
				},
				{
					"name": "Shares Site",
					"value": "Shares Site",
					"description": ""
				},
				{
					"name": "Sites Site",
					"value": "Sites Site",
					"description": ""
				},
				{
					"name": "Sites Item Analytics",
					"value": "Sites Item Analytics",
					"description": ""
				},
				{
					"name": "Sites Column Definition",
					"value": "Sites Column Definition",
					"description": ""
				},
				{
					"name": "Sites Content Type",
					"value": "Sites Content Type",
					"description": ""
				},
				{
					"name": "Sites Actions",
					"value": "Sites Actions",
					"description": ""
				},
				{
					"name": "Sites Functions",
					"value": "Sites Functions",
					"description": ""
				},
				{
					"name": "Sites Drive",
					"value": "Sites Drive",
					"description": ""
				},
				{
					"name": "Sites Base Item",
					"value": "Sites Base Item",
					"description": ""
				},
				{
					"name": "Sites List",
					"value": "Sites List",
					"description": ""
				},
				{
					"name": "Sites Onenote",
					"value": "Sites Onenote",
					"description": ""
				},
				{
					"name": "Sites Rich Long Running Operation",
					"value": "Sites Rich Long Running Operation",
					"description": ""
				},
				{
					"name": "Sites Permission",
					"value": "Sites Permission",
					"description": ""
				},
				{
					"name": "Sites Store",
					"value": "Sites Store",
					"description": ""
				},
				{
					"name": "Solutions Solutions Root",
					"value": "Solutions Solutions Root",
					"description": ""
				},
				{
					"name": "Solutions Booking Business",
					"value": "Solutions Booking Business",
					"description": ""
				},
				{
					"name": "Solutions Actions",
					"value": "Solutions Actions",
					"description": ""
				},
				{
					"name": "Solutions Booking Currency",
					"value": "Solutions Booking Currency",
					"description": ""
				},
				{
					"name": "Subscribed Skus Subscribed Sku",
					"value": "Subscribed Skus Subscribed Sku",
					"description": ""
				},
				{
					"name": "Subscriptions Subscription",
					"value": "Subscriptions Subscription",
					"description": ""
				},
				{
					"name": "Subscriptions Actions",
					"value": "Subscriptions Actions",
					"description": ""
				},
				{
					"name": "Teams Team",
					"value": "Teams Team",
					"description": ""
				},
				{
					"name": "Teams Channel",
					"value": "Teams Channel",
					"description": ""
				},
				{
					"name": "Teams Actions",
					"value": "Teams Actions",
					"description": ""
				},
				{
					"name": "Teams Functions",
					"value": "Teams Functions",
					"description": ""
				},
				{
					"name": "Teams Group",
					"value": "Teams Group",
					"description": ""
				},
				{
					"name": "Teams Teams App Installation",
					"value": "Teams Teams App Installation",
					"description": ""
				},
				{
					"name": "Teams Conversation Member",
					"value": "Teams Conversation Member",
					"description": ""
				},
				{
					"name": "Teams Teams Async Operation",
					"value": "Teams Teams Async Operation",
					"description": ""
				},
				{
					"name": "Teams Profile Photo",
					"value": "Teams Profile Photo",
					"description": ""
				},
				{
					"name": "Teams Schedule",
					"value": "Teams Schedule",
					"description": ""
				},
				{
					"name": "Teams Teamwork Tag",
					"value": "Teams Teamwork Tag",
					"description": ""
				},
				{
					"name": "Teams Teams Template",
					"value": "Teams Teams Template",
					"description": ""
				},
				{
					"name": "Teams Templates Teams Template",
					"value": "Teams Templates Teams Template",
					"description": ""
				},
				{
					"name": "Teamwork Teamwork",
					"value": "Teamwork Teamwork",
					"description": ""
				},
				{
					"name": "Teamwork Actions",
					"value": "Teamwork Actions",
					"description": ""
				},
				{
					"name": "Teamwork Workforce Integration",
					"value": "Teamwork Workforce Integration",
					"description": ""
				},
				{
					"name": "Tenant Relationships Tenant Relationship",
					"value": "Tenant Relationships Tenant Relationship",
					"description": ""
				},
				{
					"name": "Tenant Relationships Delegated Admin Customer",
					"value": "Tenant Relationships Delegated Admin Customer",
					"description": ""
				},
				{
					"name": "Tenant Relationships Delegated Admin Relationship",
					"value": "Tenant Relationships Delegated Admin Relationship",
					"description": ""
				},
				{
					"name": "Users User",
					"value": "Users User",
					"description": ""
				},
				{
					"name": "Users User Activity",
					"value": "Users User Activity",
					"description": ""
				},
				{
					"name": "Users Functions",
					"value": "Users Functions",
					"description": ""
				},
				{
					"name": "Users Agreement Acceptance",
					"value": "Users Agreement Acceptance",
					"description": ""
				},
				{
					"name": "Users App Role Assignment",
					"value": "Users App Role Assignment",
					"description": ""
				},
				{
					"name": "Users Authentication",
					"value": "Users Authentication",
					"description": ""
				},
				{
					"name": "Users Actions",
					"value": "Users Actions",
					"description": ""
				},
				{
					"name": "Users Calendar",
					"value": "Users Calendar",
					"description": ""
				},
				{
					"name": "Users Calendar Group",
					"value": "Users Calendar Group",
					"description": ""
				},
				{
					"name": "Users Event",
					"value": "Users Event",
					"description": ""
				},
				{
					"name": "Users Chat",
					"value": "Users Chat",
					"description": ""
				},
				{
					"name": "Users Contact Folder",
					"value": "Users Contact Folder",
					"description": ""
				},
				{
					"name": "Users Contact",
					"value": "Users Contact",
					"description": ""
				},
				{
					"name": "Users Directory Object",
					"value": "Users Directory Object",
					"description": ""
				},
				{
					"name": "Users Device Management Troubleshooting Event",
					"value": "Users Device Management Troubleshooting Event",
					"description": ""
				},
				{
					"name": "Users Drive",
					"value": "Users Drive",
					"description": ""
				},
				{
					"name": "Users Extension",
					"value": "Users Extension",
					"description": ""
				},
				{
					"name": "Users Site",
					"value": "Users Site",
					"description": ""
				},
				{
					"name": "Users Inference Classification",
					"value": "Users Inference Classification",
					"description": ""
				},
				{
					"name": "Users Office Graph Insights",
					"value": "Users Office Graph Insights",
					"description": ""
				},
				{
					"name": "Users Team",
					"value": "Users Team",
					"description": ""
				},
				{
					"name": "Users License Details",
					"value": "Users License Details",
					"description": ""
				},
				{
					"name": "Users Mail Folder",
					"value": "Users Mail Folder",
					"description": ""
				},
				{
					"name": "Users Managed App Registration",
					"value": "Users Managed App Registration",
					"description": ""
				},
				{
					"name": "Users Managed Device",
					"value": "Users Managed Device",
					"description": ""
				},
				{
					"name": "Users Message",
					"value": "Users Message",
					"description": ""
				},
				{
					"name": "Users O Auth 2 Permission Grant",
					"value": "Users O Auth 2 Permission Grant",
					"description": ""
				},
				{
					"name": "Users Onenote",
					"value": "Users Onenote",
					"description": ""
				},
				{
					"name": "Users Online Meeting",
					"value": "Users Online Meeting",
					"description": ""
				},
				{
					"name": "Users Outlook User",
					"value": "Users Outlook User",
					"description": ""
				},
				{
					"name": "Users Person",
					"value": "Users Person",
					"description": ""
				},
				{
					"name": "Users Profile Photo",
					"value": "Users Profile Photo",
					"description": ""
				},
				{
					"name": "Users Planner User",
					"value": "Users Planner User",
					"description": ""
				},
				{
					"name": "Users Presence",
					"value": "Users Presence",
					"description": ""
				},
				{
					"name": "Users Scoped Role Membership",
					"value": "Users Scoped Role Membership",
					"description": ""
				},
				{
					"name": "Users User Settings",
					"value": "Users User Settings",
					"description": ""
				},
				{
					"name": "Users User Teamwork",
					"value": "Users User Teamwork",
					"description": ""
				},
				{
					"name": "Users Todo",
					"value": "Users Todo",
					"description": ""
				},
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...adminAdminDescription,
		...adminServiceAnnouncementDescription,
		...adminFunctionsDescription,
		...adminActionsDescription,
		...agreementAcceptancesAgreementAcceptanceDescription,
		...agreementsAgreementDescription,
		...agreementsAgreementAcceptanceDescription,
		...agreementsAgreementFileDescription,
		...agreementsAgreementFileLocalizationDescription,
		...appCatalogsAppCatalogsDescription,
		...appCatalogsTeamsAppDescription,
		...applicationsApplicationDescription,
		...applicationsDirectoryObjectDescription,
		...applicationsExtensionPropertyDescription,
		...applicationsFederatedIdentityCredentialDescription,
		...applicationsHomeRealmDiscoveryPolicyDescription,
		...applicationsActionsDescription,
		...directoryObjectAppRoleAssignmentDescription,
		...directoryObjectEndpointDescription,
		...directoryObjectServicePrincipalDescription,
		...directoryObjectUserDescription,
		...applicationsTokenIssuancePolicyDescription,
		...applicationsTokenLifetimePolicyDescription,
		...applicationsFunctionsDescription,
		...applicationTemplatesApplicationTemplateDescription,
		...applicationTemplatesActionsDescription,
		...auditLogsAuditLogRootDescription,
		...auditLogsDirectoryAuditDescription,
		...auditLogsProvisioningObjectSummaryDescription,
		...auditLogsSignInDescription,
		...authenticationMethodConfigurationsAuthenticationMethodConfigurationDescription,
		...authenticationMethodsPolicyAuthenticationMethodsPolicyDescription,
		...authenticationMethodsPolicyAuthenticationMethodConfigurationDescription,
		...brandingOrganizationalBrandingDescription,
		...brandingOrganizationalBrandingLocalizationDescription,
		...certificateBasedAuthConfigurationCertificateBasedAuthConfigurationDescription,
		...chatsChatDescription,
		...chatsTeamsAppInstallationDescription,
		...chatsActionsDescription,
		...chatsChatMessageInfoDescription,
		...chatsConversationMemberDescription,
		...chatsChatMessageDescription,
		...chatsFunctionsDescription,
		...chatsPinnedChatMessageInfoDescription,
		...chatsTeamsTabDescription,
		...communicationsCloudCommunicationsDescription,
		...communicationsCallRecordDescription,
		...communicationsFunctionsDescription,
		...communicationsCallDescription,
		...communicationsActionsDescription,
		...communicationsOnlineMeetingDescription,
		...communicationsPresenceDescription,
		...complianceComplianceDescription,
		...connectionsExternalConnectionDescription,
		...connectionsExternalGroupDescription,
		...connectionsExternalItemDescription,
		...connectionsConnectionOperationDescription,
		...connectionsSchemaDescription,
		...contactsOrgContactDescription,
		...contactsDirectoryObjectDescription,
		...directoryObjectOrgContactDescription,
		...directoryObjectApplicationDescription,
		...directoryObjectDeviceDescription,
		...directoryObjectGroupDescription,
		...contactsActionsDescription,
		...contactsFunctionsDescription,
		...contractsContractDescription,
		...contractsActionsDescription,
		...dataPolicyOperationsDataPolicyOperationDescription,
		...deviceAppManagementDeviceAppManagementDescription,
		...deviceAppManagementAndroidManagedAppProtectionDescription,
		...deviceAppManagementDefaultManagedAppProtectionDescription,
		...deviceAppManagementIosManagedAppProtectionDescription,
		...deviceAppManagementManagedAppPolicyDescription,
		...deviceAppManagementActionsDescription,
		...deviceAppManagementManagedAppRegistrationDescription,
		...deviceAppManagementFunctionsDescription,
		...deviceAppManagementManagedAppStatusDescription,
		...deviceAppManagementManagedEBookDescription,
		...deviceAppManagementMdmWindowsInformationProtectionPolicyDescription,
		...deviceAppManagementMobileAppCategoryDescription,
		...deviceAppManagementManagedDeviceMobileAppConfigurationDescription,
		...deviceAppManagementMobileAppDescription,
		...mobileAppManagedMobileLobAppDescription,
		...mobileAppMobileLobAppDescription,
		...deviceAppManagementTargetedManagedAppConfigurationDescription,
		...deviceAppManagementVppTokenDescription,
		...deviceAppManagementWindowsInformationProtectionPolicyDescription,
		...deviceManagementDeviceManagementDescription,
		...deviceManagementApplePushNotificationCertificateDescription,
		...deviceManagementFunctionsDescription,
		...deviceManagementAuditEventDescription,
		...deviceManagementComplianceManagementPartnerDescription,
		...deviceManagementOnPremisesConditionalAccessSettingsDescription,
		...deviceManagementDetectedAppDescription,
		...deviceManagementDeviceCategoryDescription,
		...deviceManagementDeviceCompliancePolicyDescription,
		...deviceManagementActionsDescription,
		...deviceManagementDeviceCompliancePolicyDeviceStateSummaryDescription,
		...deviceManagementDeviceCompliancePolicySettingStateSummaryDescription,
		...deviceManagementDeviceConfigurationDeviceStateSummaryDescription,
		...deviceManagementDeviceConfigurationDescription,
		...deviceManagementDeviceEnrollmentConfigurationDescription,
		...deviceManagementDeviceManagementPartnerDescription,
		...deviceManagementDeviceManagementExchangeConnectorDescription,
		...deviceManagementImportedWindowsAutopilotDeviceIdentityDescription,
		...deviceManagementIosUpdateDeviceStatusDescription,
		...deviceManagementManagedDeviceOverviewDescription,
		...deviceManagementManagedDeviceDescription,
		...deviceManagementMobileThreatDefenseConnectorDescription,
		...deviceManagementNotificationMessageTemplateDescription,
		...deviceManagementRemoteAssistancePartnerDescription,
		...deviceManagementDeviceManagementReportsDescription,
		...deviceManagementResourceOperationDescription,
		...deviceManagementDeviceAndAppManagementRoleAssignmentDescription,
		...deviceManagementRoleDefinitionDescription,
		...deviceManagementSoftwareUpdateStatusSummaryDescription,
		...deviceManagementTelecomExpenseManagementPartnerDescription,
		...deviceManagementTermsAndConditionsDescription,
		...deviceManagementDeviceManagementTroubleshootingEventDescription,
		...deviceManagementWindowsAutopilotDeviceIdentityDescription,
		...deviceManagementWindowsInformationProtectionAppLearningSummaryDescription,
		...deviceManagementWindowsInformationProtectionNetworkLearningSummaryDescription,
		...devicesDeviceDescription,
		...devicesExtensionDescription,
		...devicesDirectoryObjectDescription,
		...devicesActionsDescription,
		...devicesFunctionsDescription,
		...directoryDirectoryDescription,
		...directoryAdministrativeUnitDescription,
		...directoryFunctionsDescription,
		...directoryDirectoryObjectDescription,
		...directoryActionsDescription,
		...directoryIdentityProviderBaseDescription,
		...directoryObjectsDirectoryObjectDescription,
		...directoryObjectsActionsDescription,
		...directoryRolesDirectoryRoleDescription,
		...directoryRolesDirectoryObjectDescription,
		...directoryRolesActionsDescription,
		...directoryRolesScopedRoleMembershipDescription,
		...directoryRolesFunctionsDescription,
		...directoryRoleTemplatesDirectoryRoleTemplateDescription,
		...directoryRoleTemplatesActionsDescription,
		...domainDnsRecordsDomainDnsRecordDescription,
		...domainsDomainDescription,
		...domainsDirectoryObjectDescription,
		...domainsInternalDomainFederationDescription,
		...domainsActionsDescription,
		...domainsDomainDnsRecordDescription,
		...drivesDriveDescription,
		...drivesDriveItemDescription,
		...drivesActionsDescription,
		...drivesFunctionsDescription,
		...drivesListDescription,
		...educationEducationRootDescription,
		...educationEducationClassDescription,
		...educationFunctionsDescription,
		...educationActionsDescription,
		...educationEducationUserDescription,
		...educationEducationSchoolDescription,
		...externalExternalDescription,
		...externalExternalConnectionDescription,
		...groupLifecyclePoliciesGroupLifecyclePolicyDescription,
		...groupLifecyclePoliciesActionsDescription,
		...groupsGroupDescription,
		...groupsDirectoryObjectDescription,
		...groupsAppRoleAssignmentDescription,
		...groupsCalendarDescription,
		...groupsActionsDescription,
		...groupsFunctionsDescription,
		...groupsEventDescription,
		...groupsConversationDescription,
		...groupsDriveDescription,
		...groupsExtensionDescription,
		...groupsGroupLifecyclePolicyDescription,
		...groupsOnenoteDescription,
		...groupsResourceSpecificPermissionGrantDescription,
		...groupsProfilePhotoDescription,
		...groupsPlannerGroupDescription,
		...groupsGroupSettingDescription,
		...groupsSiteDescription,
		...groupsTeamDescription,
		...groupsConversationThreadDescription,
		...groupSettingsGroupSettingDescription,
		...groupSettingTemplatesGroupSettingTemplateDescription,
		...groupSettingTemplatesActionsDescription,
		...identityIdentityContainerDescription,
		...identityIdentityApiConnectorDescription,
		...identityActionsDescription,
		...identityB2XIdentityUserFlowDescription,
		...identityFunctionsDescription,
		...identityConditionalAccessRootDescription,
		...identityIdentityProviderBaseDescription,
		...identityIdentityUserFlowAttributeDescription,
		...identityGovernanceIdentityGovernanceDescription,
		...identityGovernanceAccessReviewSetDescription,
		...identityGovernanceFunctionsDescription,
		...identityGovernanceActionsDescription,
		...identityGovernanceAppConsentApprovalRouteDescription,
		...identityGovernanceEntitlementManagementDescription,
		...identityGovernanceTermsOfUseContainerDescription,
		...identityProtectionIdentityProtectionRootDescription,
		...identityProtectionRiskDetectionDescription,
		...identityProtectionRiskyServicePrincipalDescription,
		...identityProtectionActionsDescription,
		...identityProtectionRiskyUserDescription,
		...identityProtectionServicePrincipalRiskDetectionDescription,
		...informationProtectionInformationProtectionDescription,
		...informationProtectionBitlockerDescription,
		...informationProtectionThreatAssessmentRequestDescription,
		...invitationsInvitationDescription,
		...invitationsUserDescription,
		...localizationsOrganizationalBrandingLocalizationDescription,
		...meUserDescription,
		...meUserActivityDescription,
		...meFunctionsDescription,
		...meAgreementAcceptanceDescription,
		...meAppRoleAssignmentDescription,
		...meAuthenticationDescription,
		...meActionsDescription,
		...meCalendarDescription,
		...meCalendarGroupDescription,
		...meEventDescription,
		...meChatDescription,
		...meContactFolderDescription,
		...meContactDescription,
		...meDirectoryObjectDescription,
		...meDeviceManagementTroubleshootingEventDescription,
		...meDriveDescription,
		...meExtensionDescription,
		...meSiteDescription,
		...meInferenceClassificationDescription,
		...meOfficeGraphInsightsDescription,
		...meTeamDescription,
		...meLicenseDetailsDescription,
		...meMailFolderDescription,
		...meManagedAppRegistrationDescription,
		...meManagedDeviceDescription,
		...meMessageDescription,
		...meOAuth2PermissionGrantDescription,
		...meOnenoteDescription,
		...meOnlineMeetingDescription,
		...meOutlookUserDescription,
		...mePersonDescription,
		...meProfilePhotoDescription,
		...mePlannerUserDescription,
		...mePresenceDescription,
		...meScopedRoleMembershipDescription,
		...meUserSettingsDescription,
		...meUserTeamworkDescription,
		...meTodoDescription,
		...oauth2PermissionGrantsOAuth2PermissionGrantDescription,
		...oauth2PermissionGrantsFunctionsDescription,
		...organizationOrganizationDescription,
		...organizationOrganizationalBrandingDescription,
		...organizationCertificateBasedAuthConfigurationDescription,
		...organizationExtensionDescription,
		...organizationActionsDescription,
		...permissionGrantsResourceSpecificPermissionGrantDescription,
		...permissionGrantsActionsDescription,
		...placesPlaceDescription,
		...placeRoomDescription,
		...plannerPlannerDescription,
		...plannerPlannerBucketDescription,
		...plannerPlannerPlanDescription,
		...plannerPlannerTaskDescription,
		...policiesPolicyRootDescription,
		...policiesActivityBasedTimeoutPolicyDescription,
		...policiesAdminConsentRequestPolicyDescription,
		...policiesAuthenticationFlowsPolicyDescription,
		...policiesAuthenticationMethodsPolicyDescription,
		...policiesAuthorizationPolicyDescription,
		...policiesClaimsMappingPolicyDescription,
		...policiesConditionalAccessPolicyDescription,
		...policiesCrossTenantAccessPolicyDescription,
		...policiesActionsDescription,
		...policiesFeatureRolloutPolicyDescription,
		...policiesHomeRealmDiscoveryPolicyDescription,
		...policiesIdentitySecurityDefaultsEnforcementPolicyDescription,
		...policiesPermissionGrantPolicyDescription,
		...policiesUnifiedRoleManagementPolicyDescription,
		...policiesUnifiedRoleManagementPolicyAssignmentDescription,
		...policiesTokenIssuancePolicyDescription,
		...policiesTokenLifetimePolicyDescription,
		...printPrintDescription,
		...printPrintConnectorDescription,
		...printPrintOperationDescription,
		...printPrinterDescription,
		...printActionsDescription,
		...printPrintServiceDescription,
		...printPrinterShareDescription,
		...printPrintTaskDefinitionDescription,
		...privacyPrivacyDescription,
		...privacySubjectRightsRequestDescription,
		...privacyFunctionsDescription,
		...reportsReportRootDescription,
		...reportsPrintUsageByPrinterDescription,
		...reportsPrintUsageByUserDescription,
		...reportsFunctionsDescription,
		...reportsSecurityReportsRootDescription,
		...roleManagementRoleManagementDescription,
		...roleManagementRbacApplicationDescription,
		...roleManagementFunctionsDescription,
		...roleManagementActionsDescription,
		...schemaExtensionsSchemaExtensionDescription,
		...scopedRoleMembershipsScopedRoleMembershipDescription,
		...searchSearchEntityDescription,
		...searchActionsDescription,
		...securitySecurityDescription,
		...securityAlertDescription,
		...securityAttackSimulationRootDescription,
		...securityCasesRootDescription,
		...securityActionsDescription,
		...securityFunctionsDescription,
		...securityIncidentDescription,
		...securitySecureScoreControlProfileDescription,
		...securitySecureScoreDescription,
		...servicePrincipalsServicePrincipalDescription,
		...servicePrincipalsAppRoleAssignmentDescription,
		...servicePrincipalsClaimsMappingPolicyDescription,
		...servicePrincipalsDirectoryObjectDescription,
		...servicePrincipalsDelegatedPermissionClassificationDescription,
		...servicePrincipalsEndpointDescription,
		...servicePrincipalsFederatedIdentityCredentialDescription,
		...servicePrincipalsHomeRealmDiscoveryPolicyDescription,
		...servicePrincipalsActionsDescription,
		...servicePrincipalsOAuth2PermissionGrantDescription,
		...servicePrincipalsTokenIssuancePolicyDescription,
		...servicePrincipalsTokenLifetimePolicyDescription,
		...servicePrincipalsFunctionsDescription,
		...sharesSharedDriveItemDescription,
		...sharesDriveItemDescription,
		...sharesListDescription,
		...sharesActionsDescription,
		...sharesFunctionsDescription,
		...sharesListItemDescription,
		...sharesPermissionDescription,
		...sharesSiteDescription,
		...sitesSiteDescription,
		...sitesItemAnalyticsDescription,
		...sitesColumnDefinitionDescription,
		...sitesContentTypeDescription,
		...sitesActionsDescription,
		...sitesFunctionsDescription,
		...sitesDriveDescription,
		...sitesBaseItemDescription,
		...sitesListDescription,
		...sitesOnenoteDescription,
		...sitesRichLongRunningOperationDescription,
		...sitesPermissionDescription,
		...sitesStoreDescription,
		...solutionsSolutionsRootDescription,
		...solutionsBookingBusinessDescription,
		...solutionsActionsDescription,
		...solutionsBookingCurrencyDescription,
		...subscribedSkusSubscribedSkuDescription,
		...subscriptionsSubscriptionDescription,
		...subscriptionsActionsDescription,
		...teamsTeamDescription,
		...teamsChannelDescription,
		...teamsActionsDescription,
		...teamsFunctionsDescription,
		...teamsGroupDescription,
		...teamsTeamsAppInstallationDescription,
		...teamsConversationMemberDescription,
		...teamsTeamsAsyncOperationDescription,
		...teamsProfilePhotoDescription,
		...teamsScheduleDescription,
		...teamsTeamworkTagDescription,
		...teamsTeamsTemplateDescription,
		...teamsTemplatesTeamsTemplateDescription,
		...teamworkTeamworkDescription,
		...teamworkActionsDescription,
		...teamworkWorkforceIntegrationDescription,
		...tenantRelationshipsTenantRelationshipDescription,
		...tenantRelationshipsDelegatedAdminCustomerDescription,
		...tenantRelationshipsDelegatedAdminRelationshipDescription,
		...usersUserDescription,
		...usersUserActivityDescription,
		...usersFunctionsDescription,
		...usersAgreementAcceptanceDescription,
		...usersAppRoleAssignmentDescription,
		...usersAuthenticationDescription,
		...usersActionsDescription,
		...usersCalendarDescription,
		...usersCalendarGroupDescription,
		...usersEventDescription,
		...usersChatDescription,
		...usersContactFolderDescription,
		...usersContactDescription,
		...usersDirectoryObjectDescription,
		...usersDeviceManagementTroubleshootingEventDescription,
		...usersDriveDescription,
		...usersExtensionDescription,
		...usersSiteDescription,
		...usersInferenceClassificationDescription,
		...usersOfficeGraphInsightsDescription,
		...usersTeamDescription,
		...usersLicenseDetailsDescription,
		...usersMailFolderDescription,
		...usersManagedAppRegistrationDescription,
		...usersManagedDeviceDescription,
		...usersMessageDescription,
		...usersOAuth2PermissionGrantDescription,
		...usersOnenoteDescription,
		...usersOnlineMeetingDescription,
		...usersOutlookUserDescription,
		...usersPersonDescription,
		...usersProfilePhotoDescription,
		...usersPlannerUserDescription,
		...usersPresenceDescription,
		...usersScopedRoleMembershipDescription,
		...usersUserSettingsDescription,
		...usersUserTeamworkDescription,
		...usersTodoDescription,
		...defaultDescription
		],
	};
}
