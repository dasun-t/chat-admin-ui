/*
 * (C) Copyright 2010-2024 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 *  These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

"use client";

import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { enqueueSnackbar } from "notistack";
import QRCode from "react-qr-code";
import { Persona } from "@/components/uiModels";
import useSWR, { mutate } from "swr";
import fetcher from "@/utils/fetcher";
import ContactSalesAdmin from "@/components/ContactSalesAdmin";
import Loading from "@/components/Loading";
import Link from "next/link";
import { appName } from "@/config/iconPaths";
import { EnterpriseContext } from "@/components/Auth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { WhatsAppConfigsList } from "@/components/integrations/WhatsAppConfigsList";
import { DeleteConfirmationDialog } from "@/components/integrations/DeleteConfirmationDialog";
import { Button } from "@/components/UI/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/UI/card";
import { Badge } from "@/components/UI/badge";
import { Input } from "@/components/UI/input";
import { Label } from "@/components/UI/Label";
import { Textarea } from "@/components/UI/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/UI/avatar";
import { Progress } from "@/components/UI/progress";
import { Separator } from "@/components/UI/separator";
import {
    ArrowLeft,
    CheckCircle,
    AlertCircle,
    Calendar,
    Clock,
    Phone,
    User,
    Edit3,
    Save,
    X,
    Upload,
    Camera,
    Facebook,
    ExternalLink,
    Trash2
} from "lucide-react";
import IntegrationHeader from "@/components/IntegrationHeader";

// ... (keep all your existing interfaces from the original code)
interface PersonasResp {
    multiplePersonaAllowed: boolean;
    personas: Persona[];
}

export interface MetaConfig {
    appId: string;
    whatsappConfigId: string;
    fbMessengerConfigId: string;
}

export interface EnterpriseWhatsappConfig {
    _id: string;
    name: string;
    verifiedName: string;
    displayPhoneNumber: string;
    phoneNumberId: string;
    wabaId: string;
    about: string;
    address: string;
    description: string;
    email: string;
    web1?: string;
    web2?: string;
    profilePicture: string;
    status: string;
    createdOn: string;
    lastUpdatedOn: string;
}

export interface WhatsAppConfigsResponse {
    success: boolean;
    count: number;
    configs: EnterpriseWhatsappConfig[];
}

export interface EnterpriseFbMessengerConfig {
    pageName: string;
    status: string;
    createdOn: string;
    lastUpdatedOn: string;
}

export interface EnterpriseInstagramConfig {
    id?: string;
    accountId: string;
    accountType: string;
    createdOn: string;
    igUserName: string;
    lastUpdatedOn: string;
    status: string;
    userId: string;
    userName: string;
}

export interface TryWhatsappConfig {
    _id: string;
    name: string;
    isDemo: boolean;
    whatsappLink: string;
}

export interface TryFbMessengerConfig {
    _id: string;
    name: string;
    isDemo: boolean;
    messengerLink: string;
}

export interface TryInstagramConfig {
    _id: string;
    name: string;
    isDemo: boolean;
    instagramLink: string;
    instagramBusinessLoginLink: string;
}

export interface MetaConfigsResponse {
    metaConfig: MetaConfig;
    enterpriseWhatsappConfig: EnterpriseWhatsappConfig;
    enterpriseFbConfig: EnterpriseFbMessengerConfig;
    enterpriseInstagramConfig: EnterpriseInstagramConfig;
    tryWhatsAppConfig: TryWhatsappConfig;
    tryMessengerConfig: TryFbMessengerConfig;
    tryInstagramConfig: TryInstagramConfig;
}

type ViewMode = 'list' | 'detail' | 'add-new';

export default function WhatsappIntegration() {
    const [isLoading, setIsLoading] = useState(true);
    const [viewMode, setViewMode] = useState<ViewMode>('list');
    const [selectedConfig, setSelectedConfig] = useState<EnterpriseWhatsappConfig | null>(null);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [configToDelete, setConfigToDelete] = useState<EnterpriseWhatsappConfig | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    let { enterprise } = useContext(EnterpriseContext);


    const { data: permissionsData, error: permissionsError } = useSWR<{
        data: {
            permissions: string[];
        };
    }>(`/adminv4/api/${enterprise?.id}/permissions`, fetcher);

    const { data: metaConfigData, error: metaConfigError } =
        useSWR<MetaConfigsResponse>(
            `/adminv4/api/${enterprise?.id}/integration-config`,
            fetcher,
        );

    const { data: whatsappConfigsData, error: whatsappConfigsError } =
        useSWR<WhatsAppConfigsResponse>(
            `/adminv4/api/${enterprise?.id}/whatsapp-configs`,
            fetcher,
        );


    const { data: personasData, error: personaCountError } = useSWR<PersonasResp>(
        `/adminv4/api/${enterprise?.id}/personas`,
        fetcher,
    );

    const { data: enterpriseData } = useSWR<{
        _id: string;
        waba_count: number;
    }>(`/adminv4/api/${enterprise?.id}/enterprise`, fetcher);

    const [hasWhatsAppCoexistPermission, setHasWhatsAppCoexistPermission] = useState(false);
    const [hasWhatsAppPermission, setHasWhatsAppPermission] = useState(false);
    const [hasWhatsAppBackupPermission, setHasWhatsAppBackupPermission] =
        useState(false);

    useEffect(() => {
        if (permissionsData) {
            setHasWhatsAppPermission(
                permissionsData.data.permissions.includes("WHATSAPP"),
            );
            setHasWhatsAppBackupPermission(
                permissionsData.data.permissions.includes("WHATSAPP_BACKUP"),
            );

            setHasWhatsAppCoexistPermission(
                permissionsData.data.permissions.includes("WHATSAPP_COEXIST"),
            );
        } else if (permissionsError) {
            console.error("Error fetching permissions:", permissionsError);
        }
    }, [permissionsData, permissionsError]);

    useEffect(() => {
        if ((metaConfigData || metaConfigError) && (whatsappConfigsData || whatsappConfigsError)) {
            setIsLoading(false);
        }
    }, [metaConfigData, metaConfigError, whatsappConfigsData, whatsappConfigsError]);

    const [fbInitDone, setFbInitDone] = useState(false);

    useEffect(() => {
        if (metaConfigData) {
            const loadFacebookSDK = () => {
                console.log("Calling loadFacebookSDK ");
                if ((window as any).FB) {
                    console.log("FB init calling ===> ");
                    (window as any).FB.init({
                        appId: metaConfigData.metaConfig.appId, // Facebook App ID
                        status: true,
                        cookie: true, // enable cookies
                        xfbml: true, // parse social plugins on this page
                        version: "v19.0", //Graph API version
                    });

                    (window as any).FB.getLoginStatus((response: any) => {
                        console.log("=================>>>FB INIT DONE");
                        setFbInitDone(true);
                    });
                } else {
                    setTimeout(loadFacebookSDK, 200); // Retry after 100ms
                }
            };

            // Load the JavaScript SDK asynchronously
            (function (d, s, id) {
                var js: any,
                    fjs: any = d.getElementsByTagName(s)[0];
                if (d.getElementById(id)) return;
                js = d.createElement(s);
                js.id = id;
                js.src = "https://connect.facebook.net/en_US/sdk.js";
                if (fjs && fjs.parentNode) {
                    fjs.parentNode.insertBefore(js, fjs);
                }
            })(document, "script", "facebook-jssdk");

            loadFacebookSDK();
        }
    }, [metaConfigData]);

    const handleDeleteClick = (configId: string) => {
        const config = whatsappConfigsData?.configs.find(c => c._id === configId);
        if (config) {
            setConfigToDelete(config);
            setDeleteDialogOpen(true);
        }
    };

    const handleDeleteConfirm = async () => {
        if (!configToDelete || !enterprise?.id) return;

        setIsDeleting(true);
        try {
            const response = await fetch(
                `/adminv4/api/${enterprise.id}/whatsapp-configs/${configToDelete._id}`,
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            if (response.ok) {
                enqueueSnackbar("WhatsApp integration deleted successfully", {
                    variant: "success",
                });
                
                // Refresh the configs list
                await mutate(`/adminv4/api/${enterprise.id}/whatsapp-configs`);
                
                // If we're in detail view and deleted the current config, go back to list
                if (viewMode === 'detail' && selectedConfig?._id === configToDelete._id) {
                    handleBackToList();
                }
            } else {
                const errorData = await response.json().catch(() => ({}));
                enqueueSnackbar(
                    errorData.message || "Failed to delete WhatsApp integration",
                    { variant: "error" }
                );
            }
        } catch (error) {
            console.error("Error deleting WhatsApp integration:", error);
            enqueueSnackbar("An error occurred while deleting the integration", {
                variant: "error",
            });
        } finally {
            setIsDeleting(false);
            setDeleteDialogOpen(false);
            setConfigToDelete(null);
        }
    };

    if (isLoading) {
        return <Loading />;
    }

    const handleConfigSelect = (config: EnterpriseWhatsappConfig) => {
        setSelectedConfig(config);
        setViewMode('detail');
    };

    const handleBackToList = () => {
        setSelectedConfig(null);
        setViewMode('list');
    };

    const handleAddNew = () => {
        setSelectedConfig(null);
        setViewMode('add-new');
    };

    return (
        <div className="p-4 pb-0 sm:p-6 lg:p-8">
            {/* Header Section - Full Width */}
            {viewMode === 'list' && (
                <IntegrationHeader
                    title="WhatsApp Integration"
                    description="Manage your WhatsApp Business Account integrations"
                />
            )}
            {(viewMode === 'detail' || viewMode === 'add-new') && (
                <div className="">
                    <Button
                        variant="ghost"
                        onClick={handleBackToList}
                        className="text-brand-primary hover:text-brand-primary-dark hover:bg-brand-primary/5 mb-4 -ml-3 cursor-pointer"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to List
                    </Button>
                    <div className="mb-6">
                        <h2 className="text-brand-neutral-dark mb-2">
                            {viewMode === 'detail' && selectedConfig?.name}
                            {viewMode === 'add-new' && 'Add New WhatsApp Integration'}
                        </h2>
                        <p className="text-brand-neutral max-w-3xl">
                            {viewMode === 'detail' && selectedConfig?.displayPhoneNumber}
                            {viewMode === 'add-new' && 'Connect a new WhatsApp Business Account'}
                        </p>
                    </div>
                </div>
            )}

            {/* Content Area */}
            <div className="space-y-8 w-full">
                {!hasWhatsAppPermission && (
                    <ContactSalesAdmin integration_name={"Whatsapp"} />
                )}

                {hasWhatsAppPermission && viewMode === 'list' && metaConfigData?.tryWhatsAppConfig && (
                    <WhatsAppConfigsList
                        configs={whatsappConfigsData?.configs || []}
                        onConfigSelect={handleConfigSelect}
                        onAddNew={handleAddNew}
                        onDelete={handleDeleteClick}
                        tryWhatsappConfig={metaConfigData.tryWhatsAppConfig}
                        WhatsappQRandLink={WhatsappQRandLink}
                        wabaCount={enterpriseData?.waba_count || 0}
                    />
                )}

                {hasWhatsAppPermission && viewMode === 'detail' && selectedConfig && metaConfigData?.tryWhatsAppConfig && (
                    <ExistingConfigView
                        config={selectedConfig}
                        tryWhatsapp={metaConfigData.tryWhatsAppConfig}
                        onDelete={() => handleDeleteClick(selectedConfig._id)}
                    />
                )}

                {hasWhatsAppPermission && viewMode === 'add-new' && metaConfigData?.metaConfig && metaConfigData?.tryWhatsAppConfig && (
                    <WhatsappEmbeddedFlow
                        metaConfig={metaConfigData.metaConfig}
                        tryWhatsapp={metaConfigData.tryWhatsAppConfig}
                        fbInitDone={fbInitDone}
                        hasBackupPermission={hasWhatsAppBackupPermission}
                        hasCoexistPermission={hasWhatsAppCoexistPermission}
                    />
                )}
            </div>

            {/* Delete Confirmation Dialog */}
            <DeleteConfirmationDialog
                open={deleteDialogOpen}
                onOpenChange={setDeleteDialogOpen}
                onConfirm={handleDeleteConfirm}
                configName={configToDelete?.name || configToDelete?.verifiedName}
                configPhone={configToDelete?.displayPhoneNumber}
                isDeleting={isDeleting}
            />
        </div>
    );
}

// ... (keep all your ExistingConfigView, WhatsappEmbeddedFlow, etc. from original code)
// I'll add the delete button to ExistingConfigView next
